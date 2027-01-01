import { type ParseArgsConfig, parseArgs } from "node:util";

import { Meito, MeitoError, type RequestOptions } from "@meitohq/node";

import { API_VERSION, COMMANDS } from "./commands.js";
import {
  type ConfigFiles,
  configPath,
  maskKey,
  readConfig,
  resolveSettings,
  writeConfig,
} from "./config.js";
import type { CommandSpec, FlagSpec } from "./spec.js";
import { VERSION } from "./version.js";

/** Everything the CLI touches outside itself, so tests drive it without a process or network. */
export type CliIo = {
  env: Record<string, string | undefined>;
  /** The user's home directory, where `.meito/config.json` lives. */
  home: string;
  stdout(text: string): void;
  stderr(text: string): void;
  /** All of standard input, for `--body-file -` and `auth:set` without `--key`. */
  readStdin(): Promise<string>;
  /** Whether standard output is a terminal: JSON is indented for people, one line for programs. */
  stdoutIsTty: boolean;
  files: ConfigFiles & { readFile(path: string): string };
  /** The fetch the SDK uses; the global one when absent. */
  fetch?: typeof fetch;
};

/** Exit codes: 0 done, 1 the API or the network refused the call, 2 the command line was wrong. */
export const EXIT = { ok: 0, failed: 1, usage: 2 } as const;

const BIN = "meito";

class UsageError extends Error {
  /** Whether pointing at the command's `--help` helps: yes for a wrong flag. */
  showHelp = true;
}

/** Flags every API command takes besides its own. */
const GLOBAL_FLAGS = {
  help: { type: "boolean", short: "h" },
  pretty: { type: "boolean" },
  "base-url": { type: "string" },
  "request-id": { type: "string" },
} as const;

const AUTH_COMMANDS = ["auth:set", "auth:check", "auth:clear"] as const;

/** The saved config, with a warning on stderr when the file is not JSON. */
function stored(io: CliIo) {
  return readConfig(io.files, io.home, (message) =>
    io.stderr(`${BIN}: warning: ${message}\n`),
  );
}

/** A key the user typed where it does not belong never reaches an error message. */
function redactKeys(text: string): string {
  return text.replace(/mk_(test|live)_[A-Za-z0-9]+/g, "mk_$1_…");
}

/** Run one command line (without `node` and the script). Resolves to the exit code. */
export async function run(argv: readonly string[], io: CliIo): Promise<number> {
  let commandName: string | undefined;
  try {
    const [first, second, ...rest] = argv;
    if (
      first === undefined ||
      first === "help" ||
      first === "--help" ||
      first === "-h"
    ) {
      const target = first === "help" ? second : undefined;
      if (target) {
        const name =
          target.includes(":") || rest[0] === undefined
            ? target
            : `${target}:${rest[0]}`;
        const command = findCommand(name);
        if (isAuthCommand(name)) io.stdout(authHelp());
        else if (command) io.stdout(commandHelp(command));
        else throw new UsageError(`unknown command ${redactKeys(name)}`);
      } else io.stdout(overviewHelp());
      return EXIT.ok;
    }
    if (first === "--version" || first === "-v") {
      io.stdout(`${VERSION}\n`);
      return EXIT.ok;
    }
    // `meito products list` is `meito products:list`.
    let args = second === undefined ? [] : [second, ...rest];
    commandName = first;
    if (
      !first.includes(":") &&
      second !== undefined &&
      (findCommand(`${first}:${second}`) || isAuthCommand(`${first}:${second}`))
    ) {
      commandName = `${first}:${second}`;
      args = rest;
    }
    switch (commandName) {
      case "auth:set":
        return await authSet(args, io);
      case "auth:check":
        return await authCheck(args, io);
      case "auth:clear":
        return authClear(args, io);
    }
    const command = findCommand(commandName);
    if (!command) {
      throw new UsageError(
        `unknown command ${redactKeys(commandName)}. Run ${BIN} --help for the list`,
      );
    }
    return await callOperation(command, args, io);
  } catch (error) {
    if (error instanceof UsageError) {
      io.stderr(
        `${BIN}: ${error.message}\n${
          error.showHelp && commandName && findCommand(commandName)
            ? `Run ${BIN} ${commandName} --help for its flags.\n`
            : ""
        }`,
      );
      return EXIT.usage;
    }
    if (error instanceof MeitoError) {
      io.stderr(`${JSON.stringify({ error: errorBody(error) }, null, 2)}\n`);
      return EXIT.failed;
    }
    io.stderr(
      `${BIN}: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    return EXIT.failed;
  }
}

function isAuthCommand(name: string): boolean {
  return (AUTH_COMMANDS as readonly string[]).includes(name);
}

function findCommand(name: string): CommandSpec | undefined {
  return COMMANDS.find((command) => command.name === name);
}

/** `--store_id` is `--store-id`: flags are kebab-case, field names are accepted too. */
function normalizeFlags(args: readonly string[]): string[] {
  return args.map((arg) => {
    if (!arg.startsWith("--")) return arg;
    const equals = arg.indexOf("=");
    const name = equals === -1 ? arg : arg.slice(0, equals);
    return `${name.replaceAll("_", "-")}${equals === -1 ? "" : arg.slice(equals)}`;
  });
}

function parse(args: readonly string[], options: ParseArgsConfig["options"]) {
  try {
    return parseArgs({
      args: normalizeFlags(args),
      options,
      strict: true,
      allowPositionals: false,
    }).values as Record<string, unknown>;
  } catch (error) {
    throw new UsageError(
      redactKeys(
        error instanceof Error
          ? error.message.replace(/\. To specify a positional.*$/s, "")
          : String(error),
      ),
    );
  }
}

async function callOperation(
  command: CommandSpec,
  args: readonly string[],
  io: CliIo,
): Promise<number> {
  const options: NonNullable<ParseArgsConfig["options"]> = {
    ...GLOBAL_FLAGS,
  };
  for (const flag of command.flags) {
    options[flag.name] =
      flag.type === "boolean"
        ? { type: "boolean" }
        : { type: "string", multiple: flag.type === "string-list" };
  }
  if (command.paramsIn === "body") {
    options.body = { type: "string" };
    options["body-file"] = { type: "string" };
    options["idempotency-key"] = { type: "string" };
  }
  if (command.paginated) options.all = { type: "boolean" };
  const values = parse(args, options);
  if (values.help) {
    io.stdout(commandHelp(command));
    return EXIT.ok;
  }

  const params = await buildParams(command, values, io);
  const meito = client(io, values["base-url"] as string | undefined);
  const callOptions: RequestOptions = {
    ...(typeof values["request-id"] === "string"
      ? { requestId: values["request-id"] }
      : {}),
    ...(typeof values["idempotency-key"] === "string"
      ? { idempotencyKey: values["idempotency-key"] }
      : {}),
  };
  const method = sdkMethod(meito, command);
  const call = (input: Record<string, unknown> | undefined) =>
    command.paramsIn === null
      ? method(callOptions)
      : method(input, callOptions);

  let result: unknown;
  if (values.all) {
    result = await everyPage(call, params ?? {});
  } else result = await call(params);
  printJson(io, result, values.pretty === true);
  return EXIT.ok;
}

type SdkMethod = (...args: unknown[]) => Promise<unknown>;

/** The SDK method of a command: `meito.products.list`. */
function sdkMethod(meito: Meito, command: CommandSpec): SdkMethod {
  const resource = (meito as unknown as Record<string, unknown>)[
    command.resource
  ] as Record<string, unknown> | undefined;
  const method = resource?.[command.method];
  if (typeof method !== "function") {
    throw new Error(
      `this CLI and its SDK disagree: the SDK has no ${command.resource}.${command.method}()`,
    );
  }
  return method as SdkMethod;
}

type Page = Record<string, unknown> & {
  data: unknown[];
  next_cursor: string | null;
};

/** Every page of a list, joined: the first page's other fields, all items, no cursor left. */
async function everyPage(
  call: (input: Record<string, unknown>) => Promise<unknown>,
  params: Record<string, unknown>,
) {
  const items: unknown[] = [];
  let first: Page | null = null;
  let cursor = params.cursor;
  for (;;) {
    const page = (await call(
      cursor === undefined ? params : { ...params, cursor },
    )) as Page;
    first ??= page;
    items.push(...page.data);
    if (page.next_cursor === null) break;
    cursor = page.next_cursor;
  }
  return { ...first, data: items, next_cursor: null };
}

async function buildParams(
  command: CommandSpec,
  values: Record<string, unknown>,
  io: CliIo,
): Promise<Record<string, unknown> | undefined> {
  if (command.paramsIn === null) return undefined;
  let params: Record<string, unknown> = {};
  if (command.paramsIn === "body") {
    if (values.body !== undefined && values["body-file"] !== undefined) {
      throw new UsageError("pass --body or --body-file, not both");
    }
    const text =
      typeof values.body === "string"
        ? values.body
        : typeof values["body-file"] === "string"
          ? values["body-file"] === "-"
            ? await io.readStdin()
            : readFileOrFail(io, values["body-file"])
          : null;
    if (text !== null) {
      const body = parseJson(text, "--body");
      if (body === null || typeof body !== "object" || Array.isArray(body)) {
        throw new UsageError("--body must be a JSON object");
      }
      params = body as Record<string, unknown>;
    }
  }
  for (const flag of command.flags) {
    const value = values[flag.name];
    if (value === undefined) continue;
    params[flag.field] = flagValue(flag, value);
  }
  return params;
}

function readFileOrFail(io: CliIo, path: string): string {
  try {
    return io.files.readFile(path);
  } catch {
    throw new UsageError(`cannot read --body-file ${path}`);
  }
}

function parseJson(text: string, flag: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new UsageError(`${flag} is not valid JSON`);
  }
}

/** A flag's text as the value the API takes. */
export function flagValue(flag: FlagSpec, value: unknown): unknown {
  const text = value as string;
  switch (flag.type) {
    case "boolean":
      return value === true;
    case "integer":
      if (!/^-?\d+$/.test(text.trim())) {
        throw new UsageError(`--${flag.name} must be a whole number`);
      }
      return Number(text);
    case "number": {
      const number = Number(text);
      if (text.trim() === "" || !Number.isFinite(number)) {
        throw new UsageError(`--${flag.name} must be a number`);
      }
      return number;
    }
    case "string-list":
      // Repeated, comma-separated, or a JSON array.
      return (value as string[]).flatMap((entry) => {
        if (entry.trim().startsWith("[")) {
          const list = parseJson(entry, `--${flag.name}`);
          if (
            !Array.isArray(list) ||
            !list.every((item) => typeof item === "string")
          ) {
            throw new UsageError(`--${flag.name} must be a list of strings`);
          }
          return list as string[];
        }
        return entry
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      });
    case "json":
      return parseJson(text, `--${flag.name}`);
    default:
      return text;
  }
}

function client(io: CliIo, baseUrlFlag: string | undefined): Meito {
  const settings = resolveSettings(io.env, stored(io));
  if (!settings.apiKey) {
    const error = new UsageError(
      `no API key. Set MEITO_API_KEY or run ${BIN} auth:set --key <key>; create a key at https://meito.dev/dashboard`,
    );
    error.showHelp = false;
    throw error;
  }
  const baseUrl = baseUrlFlag ?? settings.baseUrl;
  return new Meito({
    apiKey: settings.apiKey,
    userAgent: `meito-cli/${VERSION}`,
    ...(baseUrl ? { baseUrl } : {}),
    ...(io.fetch ? { fetch: io.fetch } : {}),
  });
}

function printJson(io: CliIo, value: unknown, pretty: boolean) {
  io.stdout(
    `${JSON.stringify(value, null, pretty || io.stdoutIsTty ? 2 : undefined)}\n`,
  );
}

/** The API's error body as the CLI prints it on stderr. */
function errorBody(error: MeitoError) {
  return {
    status: error.status,
    code: error.code,
    message: error.message,
    retryable: error.retryable,
    request_id: error.requestId,
    ...(error.invalidFields.length > 0
      ? { invalid_fields: error.invalidFields }
      : {}),
    ...(error.agentHint ? { agent_hint: error.agentHint } : {}),
  };
}

async function authSet(args: readonly string[], io: CliIo): Promise<number> {
  const values = parse(args, {
    key: { type: "string" },
    "base-url": { type: "string" },
    help: { type: "boolean", short: "h" },
  });
  if (values.help) {
    io.stdout(authHelp());
    return EXIT.ok;
  }
  const key = (
    typeof values.key === "string" ? values.key : await io.readStdin()
  ).trim();
  if (!/^mk_(test|live)_[A-Za-z0-9]+$/.test(key)) {
    throw new UsageError(
      "pass a Meito API key (mk_test_… or mk_live_…) with --key or on standard input",
    );
  }
  const path = writeConfig(io.files, io.home, {
    ...stored(io),
    api_key: key,
    ...(typeof values["base-url"] === "string"
      ? { base_url: values["base-url"] }
      : {}),
  });
  printJson(io, { saved: path, key: maskKey(key) }, false);
  return EXIT.ok;
}

async function authCheck(args: readonly string[], io: CliIo): Promise<number> {
  const values = parse(args, {
    help: { type: "boolean", short: "h" },
    pretty: { type: "boolean" },
    "base-url": { type: "string" },
  });
  if (values.help) {
    io.stdout(authHelp());
    return EXIT.ok;
  }
  const settings = resolveSettings(io.env, stored(io));
  const meito = client(io, values["base-url"] as string | undefined);
  const stores = await meito.stores.list();
  printJson(
    io,
    {
      key: maskKey(settings.apiKey ?? ""),
      source: settings.source,
      mode: stores.mode,
      stores: stores.data.length,
    },
    values.pretty === true,
  );
  return EXIT.ok;
}

function authClear(args: readonly string[], io: CliIo): number {
  const values = parse(args, { help: { type: "boolean", short: "h" } });
  if (values.help) {
    io.stdout(authHelp());
    return EXIT.ok;
  }
  const path = configPath(io.home);
  const saved = stored(io);
  const { api_key: _dropped, ...rest } = saved;
  // A file that is not JSON is removed whole: nothing in it can be kept.
  let cleared = true;
  if (Object.keys(rest).length > 0) writeConfig(io.files, io.home, rest);
  else cleared = io.files.remove(path);
  printJson(io, { cleared, file: path }, false);
  return EXIT.ok;
}

function pad(text: string, width: number) {
  return text.length >= width ? `${text}  ` : text.padEnd(width);
}

function authHelp(): string {
  return [
    `${BIN} auth:set --key <key> [--base-url <url>]   Save a key to ~/.meito/config.json (or pipe it on standard input)`,
    `${BIN} auth:check                                Show which key is used, its mode and how many stores it reaches`,
    `${BIN} auth:clear                                Forget the saved key`,
    "",
    "MEITO_API_KEY and MEITO_BASE_URL override the saved values.",
    "",
  ].join("\n");
}

/** `meito --help`: every command with its summary. */
export function overviewHelp(): string {
  const width =
    Math.max(
      ...[...COMMANDS.map(({ name }) => name), ...AUTH_COMMANDS].map(
        (name) => name.length,
      ),
    ) + 2;
  const lines = [
    `Meito CLI ${VERSION} (API ${API_VERSION}): one API for every store and marketplace, from the terminal.`,
    "",
    `Usage: ${BIN} <command> [flags]      ${BIN} <command> --help shows a command's flags`,
    "",
    "Commands, one per API operation:",
    ...COMMANDS.map(
      (command) =>
        `  ${pad(command.name, width)}${command.summary}${command.destructive ? " (changes or removes data)" : ""}`,
    ),
    "",
    "Your key:",
    `  ${pad("auth:set", width)}Save a key (or set MEITO_API_KEY)`,
    `  ${pad("auth:check", width)}Show the key in use, its mode and its stores`,
    `  ${pad("auth:clear", width)}Forget the saved key`,
    "",
    "Every command prints the API's JSON answer. A refused call prints the API's error body on",
    "stderr and exits 1; a wrong command line exits 2. Docs: https://meito.dev/docs/sdk#cli",
    "",
  ];
  return lines.join("\n");
}

function flagLabel(flag: FlagSpec): string {
  const value = {
    string: flag.values ? flag.values.join("|") : "text",
    integer: "n",
    number: "n",
    boolean: "",
    "string-list": "a,b,…",
    json: "json",
  }[flag.type];
  return `--${flag.name}${value ? ` <${value}>` : ""}`;
}

/** `meito <command> --help`: the route, the description and every flag. */
export function commandHelp(command: CommandSpec): string {
  const flagLines = command.flags.map((flag) => ({
    label: flagLabel(flag),
    text: `${flag.required ? "Required. " : ""}${flag.description}`,
  }));
  const globals = [
    ...(command.paramsIn === "body"
      ? [
          {
            label: "--body <json>",
            text: "The whole JSON body; flags set fields on top of it.",
          },
          {
            label: "--body-file <path>",
            text: "Read the body from a file, or - for standard input.",
          },
          {
            label: "--idempotency-key <key>",
            text: "Send again with the same key to replay the first answer instead of writing twice. A new one per call when absent.",
          },
        ]
      : []),
    ...(command.paginated
      ? [
          {
            label: "--all",
            text: "Follow next_cursor and print every item in one answer.",
          },
        ]
      : []),
    {
      label: "--request-id <id>",
      text: "Your correlation ID, echoed by the API.",
    },
    { label: "--pretty", text: "Indent the JSON (always on in a terminal)." },
    { label: "--base-url <url>", text: "Another API address." },
  ];
  const width =
    Math.max(...[...flagLines, ...globals].map(({ label }) => label.length)) +
    2;
  const kind =
    command.destructive === null
      ? "read"
      : command.destructive
        ? "write: changes or removes data"
        : "write";
  return [
    `${BIN} ${command.name}: ${command.summary}`,
    `${command.httpMethod} ${command.path} (${kind}), meito.${command.resource}.${command.method}() in @meitohq/node`,
    "",
    command.description,
    "",
    ...(flagLines.length > 0
      ? [
          "Flags:",
          ...flagLines.map(
            ({ label, text }) => `  ${pad(label, width)}${text}`,
          ),
          "",
        ]
      : []),
    "Also:",
    ...globals.map(({ label, text }) => `  ${pad(label, width)}${text}`),
    "",
  ].join("\n");
}
