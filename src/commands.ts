// Generated from the Meito OpenAPI document by @meitohq/contracts (src/sdk/cli.ts).
// Do not edit: run `pnpm run contract:generate` in the Meito repository instead.
import type { CommandSpec } from "./spec.js";

/** The API these commands were generated from: Meito API 0.1.0. */
export const API_VERSION = "0.1.0";

/** Every command, one per API operation, in the API reference's order. */
export const COMMANDS: readonly CommandSpec[] = [
  {
    "name": "health:read",
    "operationId": "health.read",
    "resource": "health",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/health",
    "summary": "Check that the service is running",
    "description": "Reports process health only. It does not check the database or any platform, and needs no credentials.",
    "destructive": null,
    "paramsIn": null,
    "paginated": false,
    "flags": []
  },
  {
    "name": "stores:list",
    "operationId": "stores.list",
    "resource": "stores",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/stores",
    "summary": "List stores",
    "description": "The connected stores that work now. client_ref keeps only one client's stores. GET /v1/connections also shows the ones that need reconnecting. A test key lists the sandbox's fake stores.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "client-ref",
        "field": "client_ref",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      }
    ]
  },
  {
    "name": "connections:list",
    "operationId": "connections.list",
    "resource": "connections",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/connections",
    "summary": "List connections",
    "description": "Every connected store with its status and the state of its product import. client_ref keeps only one client's stores. Connect your own store on the dashboard, or a client's with POST /v1/connect-links. A test key lists the sandbox's fake stores.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "client-ref",
        "field": "client_ref",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      }
    ]
  },
  {
    "name": "connect:create",
    "operationId": "connect.create",
    "resource": "connect",
    "method": "create",
    "httpMethod": "POST",
    "path": "/v1/connect-links",
    "summary": "Create a connect link",
    "description": "Creates a link your client opens to connect their own store, without an account. They pick a platform, approve and come back to your return_url. The store then appears in GET /v1/stores with your client_ref. One link connects one store. A test key's link opens a simulated approval.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "client-ref",
        "field": "client_ref",
        "type": "string",
        "required": true,
        "description": "Your own ID for this client: up to 128 letters, digits, and _ . : -. Every store they connect carries it. Do not use a name or an email address."
      },
      {
        "name": "return-url",
        "field": "return_url",
        "type": "string",
        "required": true,
        "description": "Where the client's browser goes when they finish: https://, or http://localhost while you develop. These are added to its query: meito_result, meito_link_id and, once connected, meito_store_id."
      },
      {
        "name": "brand-name",
        "field": "brand_name",
        "type": "string",
        "required": false,
        "description": "Your name as this client knows it, shown on the page instead of the one saved on the dashboard. A live link needs one of the two."
      },
      {
        "name": "brand-logo-url",
        "field": "brand_logo_url",
        "type": "string",
        "required": false,
        "description": "An https:// image shown beside the name, instead of the one saved on the dashboard."
      },
      {
        "name": "expires-in-minutes",
        "field": "expires_in_minutes",
        "type": "integer",
        "required": false,
        "description": "How long the link works: 5 to 1440 minutes, 60 by default."
      }
    ]
  },
  {
    "name": "connect:read",
    "operationId": "connect.read",
    "resource": "connect",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/connect-links",
    "summary": "Read a connect link",
    "description": "Whether the client connected a store, and which one. Check it when they come back: the address in their browser can be edited. Links are kept for 30 days after they expire.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The link's ID, from POST /v1/connect-links."
      }
    ]
  },
  {
    "name": "products:list",
    "operationId": "products.list",
    "resource": "products",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/products",
    "summary": "List products",
    "description": "Title, price, stock, SKU and barcode of each product, in the same shape for every platform. view=full adds description, photos, categories, product type and brand. Stores are read again at least once a day.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": false,
        "description": "Only this product; the list is empty when there is none."
      },
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": false,
        "description": "Only this store's products: a connection ID from GET /v1/connections."
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Products per page, 1 to 100; 50 by default. With view=full a page holds at most 50."
      },
      {
        "name": "view",
        "field": "view",
        "type": "string",
        "required": false,
        "description": "full adds each product's details (description, photos, categories, product type, brand), which are long: ask for them when you need them. summary by default.",
        "values": [
          "summary",
          "full"
        ]
      }
    ]
  },
  {
    "name": "orders:list",
    "operationId": "orders.list",
    "resource": "orders",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/orders",
    "summary": "List orders",
    "description": "Orders with their items, totals, status and dates, newest first across stores. They never include the buyer's name, email, address or phone. Works with WooCommerce, PrestaShop and eBay (the last 90 days). Read live from the store, at most 20 stores at once: with more, pass store_id or client_ref. A store that could not be read is in stores_left_out with the reason, such as permission_missing for Shopify, which does not work yet. To hear of new orders, use the webhook event order.created.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": false,
        "description": "Only this order; the list is empty when there is none."
      },
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": false,
        "description": "Only this store's orders: a connection ID from GET /v1/connections, or a sandbox store with a test key."
      },
      {
        "name": "client-ref",
        "field": "client_ref",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      },
      {
        "name": "status",
        "field": "status",
        "type": "string",
        "required": false,
        "description": "Only orders with this status now.",
        "values": [
          "unpaid",
          "to_fulfill",
          "fulfilled",
          "refunded",
          "cancelled",
          "other"
        ]
      },
      {
        "name": "created-from",
        "field": "created_from",
        "type": "string",
        "required": false,
        "description": "Only orders placed at or after this time (ISO 8601)."
      },
      {
        "name": "created-to",
        "field": "created_to",
        "type": "string",
        "required": false,
        "description": "Only orders placed at or before this time (ISO 8601)."
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Orders per page, 1 to 50; 20 by default. A page can hold fewer, even none, while next_cursor is set."
      }
    ]
  },
  {
    "name": "orders:simulate",
    "operationId": "orders.simulate",
    "resource": "orders",
    "method": "simulate",
    "httpMethod": "POST",
    "path": "/v1/orders/simulate",
    "summary": "Place a test order",
    "description": "Sells a product in a sandbox store: the order appears in GET /v1/orders, the stock goes down, and your test webhook gets order.created and stock.changed. Test keys only.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The sandbox store that sells: sandbox-store-1, sandbox-store-2, or a client's fake Shopify or eBay store."
      },
      {
        "name": "product-id",
        "field": "product_id",
        "type": "string",
        "required": false,
        "description": "What is sold; a product in stock when absent."
      },
      {
        "name": "quantity",
        "field": "quantity",
        "type": "integer",
        "required": false,
        "description": "Units sold; 1 by default."
      }
    ]
  },
  {
    "name": "feeds:read",
    "operationId": "feeds.read",
    "resource": "feeds",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/feeds",
    "summary": "Export a catalog feed",
    "description": "One store's products as a feed file, a page at a time, to upload yourself. For a link the channel fetches by itself, use POST /v1/feeds. Columns: id (sku_id for TikTok), title, description, availability, condition, price (19.99 EUR), link, image_link, brand, item_group_id, gtin and product_type. Google's file is tab-separated and adds mpn, identifier_exists, google_product_category, item_group_title, variant_option, color, size, gender, age_group, material and pattern. Products without a public page, an image or a price are left out and listed in skipped. Shopify, WooCommerce and PrestaShop stores only.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store to export: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Products per page, 1 to 200; 100 by default."
      }
    ]
  },
  {
    "name": "feeds:create",
    "operationId": "feeds.create",
    "resource": "feeds",
    "method": "create",
    "httpMethod": "POST",
    "path": "/v1/feeds",
    "summary": "Create a feed link",
    "description": "Creates a link with the store's products that Google, Meta, TikTok or Pinterest fetches by itself. Paste url once in the channel, as a scheduled feed or, for Google, as a product source in Merchant Center. It is rebuilt every day and after each change you apply. One link per store and channel. Shopify, WooCommerce and PrestaShop stores only.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      }
    ]
  },
  {
    "name": "feeds:check",
    "operationId": "feeds.check",
    "resource": "feeds",
    "method": "check",
    "httpMethod": "GET",
    "path": "/v1/feeds/check",
    "summary": "Check a catalog feed",
    "description": "The products a channel would refuse or limit: which field, why, and how to fix it. You can check before you create a feed. It does not open images or product pages, so an image that is too small, or a price that differs from the page, shows only in the channel.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store to check: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Products checked per page, 1 to 200; 100 by default."
      }
    ]
  },
  {
    "name": "feeds:list",
    "operationId": "feeds.list",
    "resource": "feeds",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/feeds/links",
    "summary": "List feed links",
    "description": "Each feed link with its address, when it was last built and fetched, how many products are in it, and whether the last build worked.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": false,
        "description": "Only this store's links."
      },
      {
        "name": "client-ref",
        "field": "client_ref",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      }
    ]
  },
  {
    "name": "feeds:delete",
    "operationId": "feeds.delete",
    "resource": "feeds",
    "method": "delete",
    "httpMethod": "POST",
    "path": "/v1/feeds/delete",
    "summary": "Delete a feed link",
    "description": "Stops the address at once. To replace one that leaked, delete it, create it again and paste the new address in the channel. The channel keeps the products it has until you change its feed there.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The feed link's id, from GET /v1/feeds/links."
      }
    ]
  },
  {
    "name": "rules:read",
    "operationId": "rules.read",
    "resource": "rules",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/feeds/rules",
    "summary": "Read a feed's rules",
    "description": "The rules and edited products one store's feed for one channel follows now, and the last changes to them.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store, as for GET /v1/feeds."
      },
      {
        "name": "channel",
        "field": "channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      }
    ]
  },
  {
    "name": "rules:preview",
    "operationId": "rules.preview",
    "resource": "rules",
    "method": "preview",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules",
    "summary": "Preview feed rules",
    "description": "Changes what one channel sees, without touching the store: leave products out, rewrite the title, description, brand or product_type, or edit one product by hand. For Google you can also set google_product_category, mpn, identifier_exists, color, size, gender and age_group. Nothing changes yet: the answer counts the products that would change, with examples. Show it to the user, then apply it with POST /v1/feeds/rules/apply within an hour.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store, as for GET /v1/feeds."
      },
      {
        "name": "channel",
        "field": "channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      },
      {
        "name": "rules",
        "field": "rules",
        "type": "json",
        "required": false,
        "description": "The feed's whole list of rules, at most 50, replacing the ones it has: read them first with GET /v1/feeds/rules to add to them. An empty list removes them all; left out, they stay."
      },
      {
        "name": "products",
        "field": "products",
        "type": "json",
        "required": false,
        "description": "Products to edit by hand, each replacing the edit that product had. An entry with only product_id removes its edit. Products not named keep theirs. At most 200 at a time and 1000 in a feed."
      }
    ]
  },
  {
    "name": "rules:apply",
    "operationId": "rules.apply",
    "resource": "rules",
    "method": "apply",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules/apply",
    "summary": "Apply feed rules",
    "description": "Makes previewed rules the feed's rules. The feed link is rebuilt at once, or within half an hour for a very large store, and the channel sees it at its next fetch. The store is not changed. Refused when the rules changed after the preview.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The change's id, from POST /v1/feeds/rules or its history."
      }
    ]
  },
  {
    "name": "rules:undo",
    "operationId": "rules.undo",
    "resource": "rules",
    "method": "undo",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules/undo",
    "summary": "Undo feed rules",
    "description": "Previews going back to the rules from before an applied change. Apply the answer with POST /v1/feeds/rules/apply. Undo the newest change first.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The change's id, from POST /v1/feeds/rules or its history."
      }
    ]
  },
  {
    "name": "matches:proposals",
    "operationId": "matches.proposals",
    "resource": "matches",
    "method": "proposals",
    "httpMethod": "GET",
    "path": "/v1/matches/proposals",
    "summary": "Propose matches",
    "description": "Products that look the same in different stores: by SKU, then barcode, then similar titles. Nothing is linked until you send a proposal's confirm entry to POST /v1/matches. An ambiguous proposal has more than one product in a store: choose one per store first.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": false,
        "description": "Only proposals involving this store: a connection ID from GET /v1/connections."
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Proposals per page, 1 to 100; 50 by default."
      }
    ]
  },
  {
    "name": "matches:confirm",
    "operationId": "matches.confirm",
    "resource": "matches",
    "method": "confirm",
    "httpMethod": "POST",
    "path": "/v1/matches",
    "summary": "Confirm matches",
    "description": "Links the same product across stores, one product per store. Send match_id to add stores to an existing match. Confirm many at once: all are saved or none.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "matches",
        "field": "matches",
        "type": "json",
        "required": true,
        "description": "Each entry links one product across stores. All are saved together, or none."
      }
    ]
  },
  {
    "name": "matches:list",
    "operationId": "matches.list",
    "resource": "matches",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/matches",
    "summary": "List matches",
    "description": "Each linked product with its listing in every store, and the stores where it is not listed yet.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "product-id",
        "field": "product_id",
        "type": "string",
        "required": false,
        "description": "Only the match this product belongs to."
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Matches per page, 1 to 100; 50 by default."
      }
    ]
  },
  {
    "name": "matches:unlink",
    "operationId": "matches.unlink",
    "resource": "matches",
    "method": "unlink",
    "httpMethod": "POST",
    "path": "/v1/matches/unlink",
    "summary": "Unlink products",
    "description": "Takes products out of their matches. A match left with one product ends.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "product-ids",
        "field": "product_ids",
        "type": "string-list",
        "required": true,
        "description": "Products to take out of their matches. A match left with one product ends."
      }
    ]
  },
  {
    "name": "syncs:list",
    "operationId": "syncs.list",
    "resource": "syncs",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/stock-syncs",
    "summary": "List stock syncs",
    "description": "The products kept in sync and those that stopped, with the reason. Each stock update is a change with requested_via sync in GET /v1/changes.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "match-id",
        "field": "match_id",
        "type": "string",
        "required": false,
        "description": "Only this match's sync."
      },
      {
        "name": "status",
        "field": "status",
        "type": "string",
        "required": false,
        "description": "Only these.",
        "values": [
          "on",
          "stopped"
        ]
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Syncs per page, 1 to 100; 50 by default."
      }
    ]
  },
  {
    "name": "syncs:start",
    "operationId": "syncs.start",
    "resource": "syncs",
    "method": "start",
    "httpMethod": "POST",
    "path": "/v1/stock-syncs",
    "summary": "Start stock sync",
    "description": "Keeps a matched product's stock the same in its stores: a sale in one lowers it in the others. Stock is then written without asking each time, until you stop it, so get the user's agreement first. Every store must hold the same stock to start: one that differs is refused with each store's number. It stops by itself, and says why, when the right number is not clear. Works with Shopify, WooCommerce, PrestaShop and eBay. A sale in PrestaShop or eBay takes up to about half an hour to reach the others. Two stores can still sell the same last item in between.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "match-ids",
        "field": "match_ids",
        "type": "string-list",
        "required": true,
        "description": "The matches whose stores follow each other from now on."
      }
    ]
  },
  {
    "name": "syncs:stop",
    "operationId": "syncs.stop",
    "resource": "syncs",
    "method": "stop",
    "httpMethod": "POST",
    "path": "/v1/stock-syncs/stop",
    "summary": "Stop stock sync",
    "description": "Stops the matches you name, or all of them with stop_all true. A write already on its way may still land. The stock stays as it is.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "match-ids",
        "field": "match_ids",
        "type": "string-list",
        "required": false,
        "description": "The matches to stop."
      },
      {
        "name": "stop-all",
        "field": "stop_all",
        "type": "boolean",
        "required": false,
        "description": "Stop every sync of this workspace and mode."
      }
    ]
  },
  {
    "name": "stores:settings",
    "operationId": "stores.settings",
    "resource": "stores",
    "method": "settings",
    "httpMethod": "GET",
    "path": "/v1/stores/settings",
    "summary": "List a store's listing settings",
    "description": "What a new listing can take from the store: eBay business policies and locations; Etsy shipping profiles, processing profiles and return policies; TikTok Shop warehouses, manufacturers and responsible persons. A create that names none of a kind uses the default; when there are several and no default, name one. Empty for the other platforms.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store: an id from GET /v1/stores."
      }
    ]
  },
  {
    "name": "categories:search",
    "operationId": "categories.search",
    "resource": "categories",
    "method": "search",
    "httpMethod": "GET",
    "path": "/v1/categories",
    "summary": "Find a category",
    "description": "Finds a category for an item: for a create's category_id (eBay, Etsy, Amazon, TikTok Shop) or an update's category_ids (Shopify, WooCommerce, PrestaShop, eBay). For a create, then read what the category needs with GET /v1/categories/attributes. Shopify, WooCommerce and PrestaShop creates take no category.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store: an id from GET /v1/stores."
      },
      {
        "name": "q",
        "field": "q",
        "type": "string",
        "required": true,
        "description": "What the item is, in a few words, such as leather hiking boots."
      }
    ]
  },
  {
    "name": "categories:attributes",
    "operationId": "categories.attributes",
    "resource": "categories",
    "method": "attributes",
    "httpMethod": "GET",
    "path": "/v1/categories/attributes",
    "summary": "Read a category's attributes",
    "description": "What a listing in this category needs: its attributes, required ones first, with the values they allow, and on eBay the conditions. Send them in a create item's attributes and ebay.condition_id.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store: an id from GET /v1/stores."
      },
      {
        "name": "category-id",
        "field": "category_id",
        "type": "string",
        "required": true,
        "description": "A category id from GET /v1/categories."
      }
    ]
  },
  {
    "name": "changes:preview",
    "operationId": "changes.preview",
    "resource": "changes",
    "method": "preview",
    "httpMethod": "POST",
    "path": "/v1/changes",
    "summary": "Preview a change",
    "description": "Every write to a store starts here: update, create, end or relist up to 250 products. The answer shows each item's values before and after, and warnings. Nothing is written until POST /v1/changes/apply. Show the preview to the user first, or give them its url to apply it themselves. A price drop of more than 30%, or a rise to more than 3 times the old price, must be confirmed when you apply. An update can also set description, photos, category, product type, brand and barcode on Shopify, WooCommerce, PrestaShop and eBay (product type only on Shopify). A create on eBay, Etsy, Amazon or TikTok Shop also needs a category (GET /v1/categories), its required attributes (GET /v1/categories/attributes), at least one photo and, on eBay, a condition, on Etsy who and when made, on TikTok Shop the package weight; an Amazon create that names an asin needs none of these. from_product_id copies photos and description from a product in another store (only the description to Shopify, WooCommerce and PrestaShop).",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": true,
        "description": "The store to change: an id from GET /v1/stores."
      },
      {
        "name": "items",
        "field": "items",
        "type": "json",
        "required": true,
        "description": "1 to 250 items, at most 50 of them create. update changes a product's title, price, stock, description, photos, category, product type, brand or barcode (the last six on Shopify, WooCommerce, PrestaShop and eBay, in at most 100 items); create adds a new product and listing (on Shopify it is published to the Online Store, and a not_published warning says when the store cannot publish it); end ends a product's listing; relist makes an ended listing active again (a relist_notice warning says when the platform does more: eBay relists as a new listing with a new item number). A change of more than 50 items, or of more than 10 that set those six, is applied in the background by a job."
      }
    ]
  },
  {
    "name": "changes:list",
    "operationId": "changes.list",
    "resource": "changes",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/changes",
    "summary": "List changes",
    "description": "Changes, newest first, with each item's result. Pass id for one change.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": true,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": false,
        "description": "Only this change."
      },
      {
        "name": "store-id",
        "field": "store_id",
        "type": "string",
        "required": false,
        "description": "Only this store."
      },
      {
        "name": "cursor",
        "field": "cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "required": false,
        "description": "Changes per page, 1 to 100; 20 by default."
      }
    ]
  },
  {
    "name": "changes:apply",
    "operationId": "changes.apply",
    "resource": "changes",
    "method": "apply",
    "httpMethod": "POST",
    "path": "/v1/changes/apply",
    "summary": "Apply a change",
    "description": "Applies a previewed change, once the user has agreed. When the preview has requires_confirmation true, send confirm_large_price_changes true too: without it you get a 422 at once, nothing is written and the preview stays valid. If the store changed since the preview, nothing is written and the change becomes stale: preview again. Up to 50 items (10 when they set descriptions, photos, categories, product types, brands or barcodes) are applied in this call. A bigger change runs in the background: the answer has status applying and a job_id, it starts within 30 minutes, and GET /v1/jobs?id= shows its progress. A store takes one change at a time: meanwhile you get a retryable 409 store_busy and the preview stays valid. After a 503 change_outcome_unknown, apply the same change again a minute later: it is finished, not repeated. If nobody does, Meito finishes it by itself within about half an hour.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "change-id",
        "field": "change_id",
        "type": "string",
        "required": true,
        "description": "The previewed change to apply."
      },
      {
        "name": "confirm-large-price-changes",
        "field": "confirm_large_price_changes",
        "type": "boolean",
        "required": false,
        "description": "Confirms every large price change in this change: drops of more than 30% and rises to more than 3 times the old price. Send true only after the user, or your own price rules, agreed to what the preview shows."
      },
      {
        "name": "confirm-large-price-drops",
        "field": "confirm_large_price_drops",
        "type": "boolean",
        "required": false,
        "description": "Confirms only the price drops of more than 30%. confirm_large_price_changes confirms drops and rises."
      }
    ]
  },
  {
    "name": "changes:undo",
    "operationId": "changes.undo",
    "resource": "changes",
    "method": "undo",
    "httpMethod": "POST",
    "path": "/v1/changes/undo",
    "summary": "Preview an undo",
    "description": "Previews putting back what an applied change did, as a new change you apply with POST /v1/changes/apply. Items edited since are left alone and listed in warnings as not_undone. Undoing a create ends the listing; undoing an end relists it.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "change-id",
        "field": "change_id",
        "type": "string",
        "required": true,
        "description": "The applied change to reverse."
      }
    ]
  },
  {
    "name": "jobs:read",
    "operationId": "jobs.read",
    "resource": "jobs",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/jobs",
    "summary": "Read a job",
    "description": "Progress of a change running in the background (job_id on the change). Read it every few seconds until its state is succeeded, failed or cancelled. Each item's result is in GET /v1/changes?id=.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The job's id: job_id of a change applied in the background."
      }
    ]
  },
  {
    "name": "billing:read",
    "operationId": "billing.read",
    "resource": "billing",
    "method": "read",
    "httpMethod": "GET",
    "path": "/v1/billing",
    "summary": "Read the bill",
    "description": "What the month costs and which client each part belongs to. Stores are counted once a day and the month is charged when it ends. Shopify stores cost nothing for now. A test key answers with a made-up bill.",
    "destructive": null,
    "paramsIn": "query",
    "paginated": false,
    "flags": [
      {
        "name": "period",
        "field": "period",
        "type": "string",
        "required": false,
        "description": "This UTC month (the default) or the one before.",
        "values": [
          "current",
          "previous"
        ]
      }
    ]
  },
  {
    "name": "webhooks:list",
    "operationId": "webhooks.list",
    "resource": "webhooks",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/webhooks",
    "summary": "Read your webhook address",
    "description": "Your webhook address, when it last accepted an event and its latest failure. Live and test keys each have their own.",
    "destructive": null,
    "paramsIn": null,
    "paginated": false,
    "flags": []
  },
  {
    "name": "webhooks:create",
    "operationId": "webhooks.create",
    "resource": "webhooks",
    "method": "create",
    "httpMethod": "POST",
    "path": "/v1/webhooks",
    "summary": "Set your webhook address",
    "description": "Sends events to your server: when a product or its stock changes, when a WooCommerce, PrestaShop or eBay store gets an order, when a change you applied is done or fails, and when a stock sync stops by itself. The answer holds the signing secret, shown only once. One address for live keys and one for test keys: delete it to use another. Shopify and WooCommerce events usually arrive within a minute or two, PrestaShop and eBay ones within about half an hour.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "url",
        "field": "url",
        "type": "string",
        "required": true,
        "description": "A public https:// address of your server. Addresses inside private networks are refused."
      }
    ]
  },
  {
    "name": "webhooks:delete",
    "operationId": "webhooks.delete",
    "resource": "webhooks",
    "method": "delete",
    "httpMethod": "POST",
    "path": "/v1/webhooks/delete",
    "summary": "Delete your webhook address",
    "description": "Stops the events and drops the ones not delivered yet. A new address gets a new secret.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "The address's id, from GET /v1/webhooks."
      }
    ]
  },
  {
    "name": "keys:list",
    "operationId": "keys.list",
    "resource": "keys",
    "method": "list",
    "httpMethod": "GET",
    "path": "/v1/keys",
    "summary": "List API keys",
    "description": "Your keys of the same mode as the calling key, revoked ones included. Secrets are never returned.",
    "destructive": null,
    "paramsIn": null,
    "paginated": false,
    "flags": []
  },
  {
    "name": "keys:create",
    "operationId": "keys.create",
    "resource": "keys",
    "method": "create",
    "httpMethod": "POST",
    "path": "/v1/keys",
    "summary": "Create an API key",
    "description": "Creates a key of the same mode as the calling key. Store the secret: it is shown only here.",
    "destructive": false,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "name",
        "field": "name",
        "type": "string",
        "required": true,
        "description": "A label to tell keys apart, such as the app that uses it."
      }
    ]
  },
  {
    "name": "keys:revoke",
    "operationId": "keys.revoke",
    "resource": "keys",
    "method": "revoke",
    "httpMethod": "POST",
    "path": "/v1/keys/revoke",
    "summary": "Revoke an API key",
    "description": "Stops a key of the same mode at once. A key may revoke itself.",
    "destructive": true,
    "paramsIn": "body",
    "paginated": false,
    "flags": [
      {
        "name": "id",
        "field": "id",
        "type": "string",
        "required": true,
        "description": "ID of the key to revoke."
      }
    ]
  }
];
