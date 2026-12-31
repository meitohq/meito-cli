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
    "description": "A test key lists the sandbox's fake stores. A live key lists the workspace's connected stores that currently work; see GET /v1/connections for every connection and its status. client_ref keeps only one client's stores.",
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
    "description": "A live key lists the stores connected to the workspace, with their status and catalog import. A test key lists the sandbox's fake stores, always connected. client_ref keeps only one client's stores. Connect your own Shopify, PrestaShop or WooCommerce store from the dashboard, or a client's with POST /v1/connect-links.",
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
    "description": "Creates a link with which one of your clients connects their own store, without a Meito account. They see who is asking, pick a platform, approve Meito there and come back to your return_url; the store then appears in GET /v1/stores with your client_ref. The link connects one store, once, and never touches another client's stores. A test key's link opens a simulated approval and gives the client a fake store of their own.",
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
        "description": "Where the client's browser goes when they finish: https://, or http://localhost while you develop. Meito adds meito_result, meito_link_id and, once connected, meito_store_id to its query."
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
    "description": "Shows whether the client connected a store and which one. Check it when the client comes back: they can edit the address their browser opens, so do not trust the query parameters alone. Links are kept for 30 days after they expire.",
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
    "description": "Products from Meito's catalog copy of your stores: title, price, stock, SKU, barcode, the platform's ID and the match linking it to other stores. view=full adds description, photos, categories, product type and brand, to find what is missing or wrong before changing it with POST /v1/changes. A live key reads the copy of the workspace's connected stores, filled by an import when a store is linked; a test key reads the sandbox's fake stores.",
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
    "description": "Orders of your Shopify, WooCommerce, PrestaShop and eBay stores in one shape: items, totals, status and dates, each item with its product in GET /v1/products. They never carry the buyer's name, email, address or phone: Meito does not ask the store for them. Meito reads the orders from the stores while you wait and keeps no copy, so what you get is current. Newest first across stores, at most 20 stores at once: with more, pass store_id or client_ref. Shopify stores have to let Meito read their orders, which Meito's Shopify app does not ask for yet: until then they are in stores_left_out as permission_missing. Shopify gives apps the last 60 days of orders, eBay the last 90. A PrestaShop store's key has to allow View on orders, order_details, order_states and order_slip; until it does, the store is in stores_left_out as permission_missing. eBay limits the calls all Meito users make together, so an eBay store can be unavailable until the next day once it has used its share. Etsy, Amazon and TikTok Shop stores are named in stores_left_out. New orders also arrive as the webhook event order.created. A test key reads made-up orders.",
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
    "description": "Sells a product in a sandbox store, as a buyer would: the order appears in GET /v1/orders, the stock goes down, and order.created and stock.changed go to your test webhook address. Test keys only; it never touches a real store.",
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
    "description": "One store's products as a catalog feed for Meta, TikTok, Pinterest or Google, a page at a time, to upload in the channel's catalog manager. To give the channel one address it fetches by itself, create a feed link with POST /v1/feeds instead. Columns: id (sku_id for TikTok), title, description, availability (in stock or out of stock), condition (always new), price (19.99 EUR), link, image_link, brand, item_group_id (the product a variant belongs to), gtin (the barcode, when it is all digits) and product_type (the merchant's own category, levels joined with ' > '). Google's file is tab-separated, says in_stock or out_of_stock, and adds mpn, identifier_exists, google_product_category, item_group_title, variant_option, color, size, gender, age_group, material and pattern. Built from Meito's catalog copy as of the store's last import, which Meito refreshes daily: a description falls back to the title and a brand to the store's name (not for Google), and a product shoppers cannot see, or without an image or a price, is left out and listed in skipped. The feed's rules (POST /v1/feeds/rules) are followed. Shopify, WooCommerce and PrestaShop stores only: eBay and Etsy listings cannot be exported (their API terms).",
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
    "description": "Creates an address that a channel fetches by itself: the store's whole catalog as one file for Meta, TikTok, Pinterest or Google (CSV, tab-separated for Google). Paste it as a scheduled feed in the channel's catalog manager, or as a product source in Google Merchant Center. Meito builds the file again after each time it reads the store, at least once a day, and after each change you apply through Meito; if a refresh fails, the last good file stays. A store has one link per channel. Check the products first with GET /v1/feeds/check. eBay and Etsy listings cannot be exported (their API terms).",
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
    "description": "Lists the products of a store that a channel would refuse or limit, before you give it the feed: which field, why, and how to fix it. It checks Meito's copy of the store against the channel's published rules; it does not open images or product pages, so an image that is too small, or a price that differs from the page, shows only in the channel. No feed link is needed.",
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
    "description": "The feed links of this workspace, in the key's mode, each with its address, when its file was last built and last fetched, how many products are in it, and whether its last refresh worked.",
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
    "description": "The address stops working at once and its file is deleted. To replace an address that leaked, delete the link and create it again: the new one has another address, which you then paste in the channel. The channel keeps the products it already has until you change its feed there.",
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
    "description": "The rules and hand-edited products that one store's feed for one channel follows now, and the last changes to them.",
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
    "description": "Changes what one store's feed for one channel says, without touching the store: leave products out by a condition, rewrite the title, description, brand or product_type from a template, or set one product's values by hand. For Google, rules and edits also set google_product_category, mpn, identifier_exists, color, size, gender and age_group. This call changes nothing yet: it runs the rules on the store's products and answers how many change, with examples before and after. Show that to the user, then apply it with POST /v1/feeds/rules/apply within an hour. Rules run the same way every time the feed is built, new products included. When the whole store was checked, a product_id that is not in it is refused (product_not_found).",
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
    "description": "Makes a previewed change the feed's rules. GET /v1/feeds and GET /v1/feeds/check follow it at once, and a feed link's file is built again now, or within half an hour for a very large store; when the rules leave no product, the link keeps its last file. The channel sees it the next time it fetches the link. The store is not written to. Refused when the feed's rules changed after the preview.",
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
    "description": "Previews going back to the rules and hand edits the feed had before an applied change; apply the answer with POST /v1/feeds/rules/apply. Only what the feed follows now can be undone: undo newer changes first.",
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
    "description": "Products that look like the same product in different stores, among those not yet matched: first by SKU, then by barcode, then by similar titles, so products without a SKU (common on Etsy) are still found. Meito never links them by itself: confirm a proposal by sending its confirm entry to POST /v1/matches. An ambiguous proposal has more than one product in a store; choose one per store first.",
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
    "description": "Link the same product across stores, one product per store: a new match, or more stores for an existing one (match_id). Confirm many at once; all are saved or none. Confirming products that are already matched together changes nothing and returns their match.",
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
    "description": "Confirmed matches: each product with its listing in every store it is matched in, and the stores where it is not listed yet.",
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
    "description": "Take products out of their matches, for a match that was wrong. A match left with a single product ends. Products in no match are reported and left alone.",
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
    "description": "The matches whose stock Meito keeps in step, those on and those that stopped, with the reason. Each write a sync makes is an ordinary change with requested_via sync: read them with GET /v1/changes.",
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
    "description": "From now on, when the stock of a matched product changes in one store, Meito writes the same change to the others without asking, until you stop it. Get the user's agreement first. Every store must hold the same stock to start; one that differs is refused with each store's number, so set them equal with a change and start again. Sales in several stores at once are added up. Meito stops a match by itself, and says why, when it cannot tell the right number. Works on Shopify, WooCommerce, PrestaShop and eBay stores, and on every sandbox store. Shopify and WooCommerce tell Meito of a sale; Meito checks PrestaShop and eBay about every half hour, so a sale there takes that long to reach the others. It shortens the time in which two stores can sell the same last item; it cannot rule it out.",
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
    "description": "Stop the matches you name, or all of them with stop_all true. No new write starts after this answers; one already on its way to a store may still land. The stock stays as it is in every store.",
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
    "description": "The settings a new listing takes from the store: eBay business policies (shipping, payment, return) and locations; Etsy shipping profiles, processing profiles and return policies; TikTok Shop warehouses, manufacturers and responsible persons. A create that names none of a kind uses the one marked default; when a store has several and none is default, the create must name one. Empty for Shopify, WooCommerce, PrestaShop and Amazon.",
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
    "description": "Categories of a store that fit an item, for a create item's category_id (eBay, Etsy, Amazon, TikTok Shop) or an update's category_ids (Shopify, WooCommerce, PrestaShop, eBay). eBay and Amazon (whose categories are product types) suggest them from the words; on Etsy and TikTok Shop Meito matches the words against the platform's seller categories. On Shopify they come from its product taxonomy; on WooCommerce and PrestaShop they are the store's own. For a create, then read the category's attributes with GET /v1/categories/attributes; Shopify, WooCommerce and PrestaShop creates take no category.",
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
    "description": "What a listing in this category needs: its attributes (eBay item specifics, Etsy properties, Amazon product type attributes, TikTok Shop product attributes), required ones first, with the values they allow, and on eBay the conditions it allows. Send them in a create item's attributes and ebay.condition_id.",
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
    "description": "Every write to a store starts here. Meito reads the listings from the live store and returns the change unapplied: each item's values before and after, warnings, and whether a price drop of more than 30% needs confirming. Nothing is written until POST /v1/changes/apply. Show the preview to the user before applying it, or give them its url, where they can apply it themselves. An update can also set a product's description, photos, category, product type, brand and barcode on Shopify, WooCommerce, PrestaShop and eBay (a product type only on Shopify); a field the store's platform cannot take is refused with field_not_supported. A test key changes the sandbox; a live key changes a connected Shopify, WooCommerce, PrestaShop (8.0 or later), eBay, Etsy, Amazon or TikTok Shop store. A create on eBay, Etsy, Amazon or TikTok Shop also needs a category (GET /v1/categories), the category's required attributes (GET /v1/categories/attributes), at least one photo and, on eBay, a condition, on Etsy who and when made, on TikTok Shop the package weight; an Amazon create that names an asin needs none of these. from_product_id copies photos and description from a product in another store, and the store's settings (GET /v1/stores/settings) are filled in when the store has one of a kind. The preview checks all of it with the store and lists every problem at once, and its listing shows what will be created.",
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
    "description": "The workspace's changes for this key's mode, newest first, with each item's result. Pass id for one change.",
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
    "description": "Applies a previewed change once the user has confirmed it. Meito reads the listings again first: if the store changed since the preview, nothing is written and the change becomes stale (preview again). A change of up to 50 items (10 when they set descriptions, photos, categories, product types, brands or barcodes) is applied in this request and each item's result is returned. A bigger one is applied in the background: the answer is the change with status applying and a job_id, the job starts within 30 minutes (Meito runs background work every 30 minutes) and writes at the store's rate limit, and GET /v1/jobs?id= shows its progress while GET /v1/changes?id= shows each item's result. A store applies one change at a time, so each change reads the store only after the one before it has written: while another change of the store is being applied (in a request, or in the background until its job ends), apply answers a retryable 409 store_busy and the preview stays valid. A change applies once; a retry with the same Idempotency-Key returns the first result. When the platform does not confirm a write, the answer is a retryable 503 change_outcome_unknown: the change keeps its store for a minute, since the platform may still run the write, then apply the same change again and Meito finishes it from what the store holds.",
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
        "name": "confirm-large-price-drops",
        "field": "confirm_large_price_drops",
        "type": "boolean",
        "required": false,
        "description": "Send true only after the user agreed to the price drops of more than 30% the preview shows."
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
    "description": "Previews the reversal of an applied change as a new change, which POST /v1/changes/apply applies like any other. Only items the store still holds as the change left them are reversed; the others are listed in warnings as not_undone. Every field goes back to what the store held, photos included: a photo removed on WooCommerce stays in its media library, and undo puts it back from there. Undoing a created listing ends it (it is not deleted); undoing an end relists it.",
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
    "description": "Progress of background work, such as a change of more than 50 items being applied (job_id on the change). Read it again every few seconds until its state is succeeded, failed or cancelled; each item's result is on the change, GET /v1/changes?id=. Jobs write at each store's rate limit, one job per store at a time, so two stores' jobs run side by side.",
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
    "description": "What a month costs and which client each part belongs to, so an agency can pass it on. Stores are counted once a day while they are connected, and the month is charged when it ends. Shopify stores cost nothing for now. A test key answers with a made-up bill for the sandbox's stores.",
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
    "description": "The address that receives this workspace's events, with when it last accepted one and its latest failure. A live key reads the one for your connected stores, a test key the one for the sandbox.",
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
    "description": "Meito posts an event to this address when a product or its stock changes in a store, when a WooCommerce, PrestaShop or eBay store gets an order (a Shopify store too, once it lets Meito read its orders), when a change you asked for is applied or fails, and when a stock sync stops by itself. A workspace has one address for live keys and one for test keys; delete the current one to use another. The answer holds the signing secret, shown only once. Shopify and WooCommerce tell Meito of a change, usually within a minute or two. PrestaShop and eBay stores do not, so Meito checks them about every half hour. Other stores' changes arrive when Meito next reads them.",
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
    "description": "Lists the workspace's keys of the same mode as the calling key, including revoked ones. Secrets are never returned.",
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
    "description": "Creates a key of the same mode as the calling key; a test key cannot create a live one. Store the secret when it is returned: it is shown only in this response.",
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
    "description": "Revokes a key of the same mode as the calling key; it stops working at once. Revoking a revoked key returns it unchanged. A key may revoke itself.",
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
