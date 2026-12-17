<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://meito.dev/brand/meito-logo-on-dark.svg">
  <img src="https://meito.dev/brand/meito-logo.svg" alt="Meito" height="40">
</picture>

# Meito CLI

The [Meito API](https://meito.dev/docs) from the terminal: one API to read catalogs and change
listings across stores and marketplaces, with a preview before every write and an undo after it.

There is one command per API operation, generated from the API's
[OpenAPI document](https://api.meito.dev/v1/openapi.json) on top of the
[Node.js SDK](https://www.npmjs.com/package/@meitohq/node), so the CLI always matches the API it
was released with. Every command prints the API's JSON answer, which makes it easy to script and
to hand to an AI agent.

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
