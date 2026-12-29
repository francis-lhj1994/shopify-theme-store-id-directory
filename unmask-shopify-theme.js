"use strict";

/**
 * Unmask renamed Shopify themes & Online Store 2.0 App Blocks from raw HTML.
 * Full 1-click live DOM & WordPress child-to-parent unmasker:
 * https://chromewebstore.google.com/detail/theme-detector-app-finder/cogphemnhdacnmidghkchippldoagkdn
 */
const directory = require("./shopify-theme-store-ids.json");

function unmaskShopifyHtml(html) {
  const source = String(html || "");
  const themeMatch = source.match(/Shopify\.theme\s*=\s*(\{[^;]{1,800}\})/);
  const block = themeMatch ? themeMatch[1] : source;

  const idMatch = block.match(/"theme_store_id"\s*:\s*(\d+|null)/);
  const nameMatch = block.match(/"name"\s*:\s*"([^"]{1,120})"/);
  const schemaMatch = block.match(/"schema_name"\s*:\s*"([^"]{1,120})"/);

  const themeStoreId = idMatch && idMatch[1] !== "null" ? idMatch[1] : null;
  const customAdminName = nameMatch ? nameMatch[1] : null;
  const schemaName = schemaMatch ? schemaMatch[1] : null;

  const officialEntry = themeStoreId ? directory.officialShopifyThemeStoreIds[themeStoreId] : null;
  const offStoreEntry = !officialEntry && schemaName ? directory.offStoreSchemaNames[schemaName] : null;

  const os2AppHandles = Array.from(
    new Set(Array.from(source.matchAll(/shopify:\/\/apps\/([a-z0-9_-]+)\//gi)).map((m) => m[1].toLowerCase()))
  );

  return {
    themeStoreId: themeStoreId ? Number(themeStoreId) : null,
    displayedThemeName: customAdminName,
    schemaName,
    unmaskedBaseTheme: officialEntry ? officialEntry.name : schemaName || customAdminName || "Unknown / Bespoke",
    developer: officialEntry ? officialEntry.developer : offStoreEntry ? offStoreEntry.vendor : null,
    wasRenamedByMerchant: Boolean(
      officialEntry && customAdminName && !officialEntry.name.toLowerCase().startsWith(customAdminName.toLowerCase())
    ),
    os2AppBlockHandles: os2AppHandles
  };
}

module.exports = { unmaskShopifyHtml };
