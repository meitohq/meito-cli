<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://meito.dev/brand/meito-logo-on-dark.svg">
  <img src="https://meito.dev/brand/meito-logo.svg" alt="Meito" height="40">
</picture>

# Meito CLI

The [Meito API](https://meito.dev/docs) from the terminal: one API to read catalogs and change
listings across stores and marketplaces, with a preview before every write and an undo after it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://meito.dev/brand/launch-wrong-price-on-dark.png">
  <img src="https://meito.dev/brand/launch-wrong-price.png" alt="A tent's price is about to change from €50.40 to €5.04. Meito warns that the price drops by 90%, and the Apply button waits until a person ticks that they agree. Headline: A typo? Nothing is written until you say yes." width="800">
</picture>

There is one command per API operation, generated from the API's
[OpenAPI document](https://api.meito.dev/v1/openapi.json) on top of the
[Node.js SDK](https://www.npmjs.com/package/@meitohq/node), so the CLI always matches the API it
was released with. Every command prints the API's JSON answer, which makes it easy to script and
to hand to an AI agent.

## Set it up with your coding agent

Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Set up Meito in this project and make a first change on its sandbox.

Meito is one API for stores and marketplaces. Every change is previewed first, applied only after I agree, and can be undone.

1. Read https://meito.dev/llms.txt. It is the whole API reference.
2. Look for MEITO_API_KEY in the environment or in .env. If it is missing, ask me to sign in at https://meito.dev/sign-in, create a test key on the dashboard and save it in .env myself. Don't ask me to paste it in this chat, and keep .env out of git.
3. In a Node.js project, run npm install @meitohq/node. Otherwise call https://api.meito.dev directly.
4. List the stores the key reaches. A test key reaches three fake stores, so nothing real can change.
5. Find a product that two of those stores sell and preview one new price in both. Show me each price before and after, and wait for my yes.
6. Apply both changes and read the prices back. Then preview the undo, apply it, and check the old prices are back.
7. Tell me what you did and where Meito fits in this project.
```

## Install

```sh
npm install -g @meitohq/cli
```

Node.js 22 or later.

## Your key

Create a key on the [dashboard](https://meito.dev/dashboard). Keys starting `mk_test_` reach the
sandbox's fake stores; keys starting `mk_live_` reach your connected stores.

```sh
export MEITO_API_KEY=mk_test_…        # or save it: meito auth:set --key mk_test_…
meito auth:check                      # the key in use, its mode and how many stores it reaches
```

`meito auth:set` saves the key in `~/.meito/config.json` (on macOS and Linux, readable only by
you); it also takes the key on standard input. `MEITO_API_KEY` wins over the saved key, and `meito auth:clear` forgets it.

## Use

```sh
meito stores:list
meito products:list --store-id sandbox-store-1 --limit 3

# Every write is previewed first, then applied, and can be undone.
CHANGE_ID=$(meito changes:preview --store-id sandbox-store-1 \
  --items '[{"action":"update","product_id":"sbx-p-1-1","set":{"price_minor":1295}}]' | jq -r .id)
meito changes:apply --change-id "$CHANGE_ID"
UNDO_ID=$(meito changes:undo --change-id "$CHANGE_ID" | jq -r .id)
meito changes:apply --change-id "$UNDO_ID"
```

The same steps in one file of JavaScript are in
[`first-change.mjs`](https://github.com/meitohq/meito-node/blob/main/examples/first-change.mjs), an
example that comes with the [Node.js SDK](https://www.npmjs.com/package/@meitohq/node). It prints
the price before and after, runs only with a test key and reads it from the environment.

Create a free test key on the [dashboard](https://meito.dev/dashboard/keys) and save it in a file
named `.env`, kept out of git, as `MEITO_API_KEY=mk_test_…`. Then:

```sh
npm install @meitohq/node
node --env-file=.env node_modules/@meitohq/node/examples/first-change.mjs
```

Commands are named after the API's operation IDs: `products:list` is `products.list`
(`GET /v1/products`), `changes:apply` is `changes.apply` (`POST /v1/changes/apply`).
`meito --help` lists them all and `meito <command> --help` shows its route and flags.

- Each query parameter and body field is a flag: `store_id` is `--store-id`. Lists of IDs take
  commas (`--product-ids a,b`), objects and lists of objects take JSON (`--items '[…]'`), and
  `--body '<json>'` or `--body-file <path>` (`-` for standard input) sends a whole body.
- `--all` follows `next_cursor` on lists and prints every item in one answer.
- Every write sends an Idempotency-Key, a new one per call. Pass `--idempotency-key` to make a
  retried write replay its first answer instead of writing twice.
- JSON is indented in a terminal and on one line when piped; `--pretty` always indents.

## Errors

A refused call prints the API's error body on standard error and exits 1:

```json
{
  "error": {
    "status": 400,
    "code": "invalid_request",
    "message": "The request is invalid",
    "retryable": false,
    "request_id": "…",
    "invalid_fields": [{ "path": "query.limit", "message": "…" }],
    "agent_hint": "…"
  }
}
```

A wrong command line (an unknown command or flag, a value of the wrong type) exits 2 before
anything is sent. Network failures, timeouts and errors the API marks `retryable` are retried by
the SDK first.

## Configuration

| Variable         | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `MEITO_API_KEY`  | The API key; wins over the saved one                  |
| `MEITO_BASE_URL` | Another API address (default `https://api.meito.dev`) |

Requests send `User-Agent: meito-node/<version> meito-cli/<version>`.

## About this repository

This repository is generated from the Meito API's contracts on every API release; changes made
here directly are overwritten. Report problems at pere@meito.dev.

## License

[MIT](LICENSE)
