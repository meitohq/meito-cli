import type { Operations } from "@meitohq/node";

/** How a flag's text becomes the value sent. */
export type FlagType =
  | "string"
  | "integer"
  | "number"
  | "boolean"
  | "string-list"
  | "json";

/** One flag of a command: a query parameter or a top-level body field of its operation. */
export type FlagSpec = {
  /** The flag without its dashes: `store-id` for `store_id`. */
  name: string;
  /** The query parameter or body field it fills. */
  field: string;
  type: FlagType;
  required: boolean;
  description: string;
  /** The values the API accepts, when it lists them. */
  values?: readonly string[];
};

/** One command: one API operation, called through the SDK method of the same operation ID. */
export type CommandSpec = {
  /** `products:list` for the operation `products.list`. */
  name: string;
  /** Typed by the SDK, so a command the SDK lacks fails the typecheck. */
  operationId: keyof Operations;
  /** The SDK resource and method: `meito.products.list()`. */
  resource: string;
  method: string;
  httpMethod: string;
  path: string;
  summary: string;
  description: string;
  /** Null for a read; for a write, whether it can overwrite or remove data. */
  destructive: boolean | null;
  paramsIn: "query" | "body" | null;
  /** A list paged with `next_cursor`, which `--all` follows. */
  paginated: boolean;
  flags: readonly FlagSpec[];
};
