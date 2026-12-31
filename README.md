# Shopify `theme_store_id` & Online Store 2.0 App Block Lookup Directory (2026–2027)

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-ThemeRadar_Extension-0284c7?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/theme-detector-app-finder/cogphemnhdacnmidghkchippldoagkdn)
[![Live Edge Scanner](https://img.shields.io/badge/Live_Scanner-launchfastinco.com%2Fthemeradar-10b981)](https://launchfastinco.com/themeradar/)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

Open-source machine-readable JSON directory and JavaScript helper for unmasking renamed **Shopify Online Store 2.0 themes** (`window.Shopify.theme.theme_store_id` & `schema_name`), detecting **Online Store 2.0 App Blocks** (`shopify://apps/{handle}/blocks/...`), and resolving **WordPress Child-to-Parent theme frameworks**.

---

## Why Basic Shopify Theme Checkers Get Fooled

Over **70% of established DTC Shopify brands** rename their active theme inside `Shopify Admin → Online Store → Themes` to labels like `"Production-v4.2-BFCM"` or `"Brand-Custom-2026"`.

Naive scrapers only read `Shopify.theme.name` and report `"Brand-Custom-2026 (Custom Theme)"`. Under the hood, Shopify exposes two immutable identifiers in the storefront DOM:

1. **`Shopify.theme.theme_store_id`** — Permanent integer ID assigned to every official Shopify Theme Store theme (e.g., `887` = **Dawn**, `857` = **Impulse**, `855` = **Prestige**, `1399` = **Impact**).
2. **`Shopify.theme.schema_name`** — Defined inside `config/settings_schema.json`. When `theme_store_id` is `null` (uploaded via `.zip`), `schema_name` unmasks popular off-store themes like **Shrine**, **Shrine Pro**, **Minimog**, **Ella**, **Kalles**, **Debutify**, and **Turbo**.

> **1-Click Browser Inspection (Bypasses Cloudflare WAF 403 Blocks):**
> Server-side URL checkers fail on ~40% of storefronts protected by Cloudflare Turnstile/WAF. To inspect the live rendered DOM locally in `<35 ms` with strict `activeTab` privacy (zero `<all_urls>` background tracking), install **[ThemeRadar — Theme Detector & App Finder for Shopify & WordPress](https://chromewebstore.google.com/detail/theme-detector-app-finder/cogphemnhdacnmidghkchippldoagkdn)** or run a quick web check at **[launchfastinco.com/themeradar/](https://launchfastinco.com/themeradar/)**.

---

## Official `Shopify.theme.theme_store_id` Reference Table (88 Verified IDs)

| `theme_store_id` | Official Shopify Theme | Developer | Architecture | Tier |
| :--- | :--- | :--- | :--- | :--- |
| `2481` | **Horizon** | Shopify | Horizon Theme-Blocks | Free Official |
| `2699` | **Trade** | Shopify | Online Store 2.0 (B2B) | Free Official |
| `3620` | **Pitch** | Shopify | Horizon Theme-Blocks | Free Official |
| `3621` | **Atelier** | Shopify | Horizon Theme-Blocks | Free Official |
| `3622` | **Fabric** | Shopify | Horizon Theme-Blocks | Free Official |
| `3623` | **Dwell** | Shopify | Horizon Theme-Blocks | Free Official |
| `3624` | **Heritage** | Shopify | Horizon Theme-Blocks | Free Official |
| `3625` | **Ritual** | Shopify | Horizon Theme-Blocks | Free Official |
| `3626` | **Savor** | Shopify | Horizon Theme-Blocks | Free Official |
| `3627` | **Tinker** | Shopify | Horizon Theme-Blocks | Free Official |
| `3628` | **Vessel** | Shopify | Horizon Theme-Blocks | Free Official |
| `887` | **Dawn** | Shopify | Online Store 2.0 | Free Official |
| `1356` | **Sense** | Shopify | Online Store 2.0 | Free Official |
| `1357` | **Craft** | Shopify | Online Store 2.0 | Free Official |
| `1363` | **Crave** | Shopify | Online Store 2.0 | Free Official |
| `1368` | **Refresh** | Shopify | Online Store 2.0 | Free Official |
| `1431` | **Spotlight** | Shopify | Online Store 2.0 | Free Official |
| `1434` | **Taste** | Shopify | Online Store 2.0 | Free Official |
| `1499` | **Studio** | Shopify | Online Store 2.0 | Free Official |
| `1500` | **Ride** | Shopify | Online Store 2.0 | Free Official |
| `1567` | **Origin** | Shopify | Online Store 2.0 | Free Official |
| `1571` | **Publisher** | Shopify | Online Store 2.0 | Free Official |
| `857` | **Impulse** | Archetype Themes | Online Store 2.0 | Paid Flagship |
| `847` | **Motion** | Archetype Themes | Online Store 2.0 | Paid Flagship |
| `885` | **Expanse** | Archetype Themes | Online Store 2.0 | Paid Flagship |
| `1436` | **Fetch** | Archetype Themes | Online Store 2.0 | Paid Flagship |
| `1532` | **Gem** | Archetype Themes | Online Store 2.0 | Paid Flagship |
| `855` | **Prestige** | Maestrooo | Online Store 2.0 | Paid Luxury |
| `1399` | **Impact** | Maestrooo | Online Store 2.0 | Paid DTC |
| `606` | **Focal** | Maestrooo | Online Store 2.0 | Paid Editorial |
| `871` | **Warehouse** | Maestrooo | Online Store 2.0 | Paid Large Catalog |
| `568` | **Symmetry** | Clean Canvas | Online Store 2.0 | Paid Apparel |
| `657` | **Enterprise** | Clean Canvas | Online Store 2.0 | Paid High-Volume |
| `653` | **Canopy** | Clean Canvas | Online Store 2.0 | Paid Grocery/Catalog |
| `868` | **Broadcast** | Invisible Themes | Online Store 2.0 | Paid Conversion |
| `730` | **Empire** | Pixel Union | Online Store 2.0 | Paid Marketplace |
| `739` | **Pipeline** | Groupthought | Online Store 2.0 | Paid Minimal Luxury |
| `775` | **Palo Alto** | Presidio Creative | Online Store 2.0 | Paid DTC Brand |
| `1420` | **Stiletto** | Fluorescent Design Inc. | Online Store 2.0 | Paid Editorial |
| `1198` | **Spark** | Fluorescent Design Inc. | Online Store 2.0 | Paid Direct-to-Consumer |
| `1476` | **Be Yours** | RoarTheme | Online Store 2.0 | Paid Versatile |
| `1464` | **Reforma** | Fuel Themes | Online Store 2.0 | Paid B2B / Catalog |
| `1414` | **Blum** | SalesHunterThemes | Online Store 2.0 | Paid Fashion/Beauty |
| `829` | **Testament** | We Are Underground | Online Store 2.0 | Paid Apparel |
| `601` | **Envy** | Eight Themes | Online Store 2.0 | Paid Promotional |
| `796` | **Debut** | Shopify | Vintage Liquid | Legacy Free |

Full JSON dataset: [`shopify-theme-store-ids.json`](./shopify-theme-store-ids.json).

---

## Off-Store Themes (`theme_store_id: null`) Unmasked via `schema_name`

When a merchant uploads a `.zip` theme purchased outside `themes.shopify.com`, `theme_store_id` evaluates to `null`. Check `Shopify.theme.schema_name`:

- `Shrine` / `Shrine Pro` — Shrine Solutions
- `Minimog` — FoxEcom (ThemeForest)
- `Ella` — HaloThemes (ThemeForest)
- `Kalles` — The4 (ThemeForest)
- `Debutify` — Debutify Corp
- `Turbo` / `Flex` — Out of the Sandbox
- `Wokiee` — p-themes (ThemeForest)
- `Booster` — Booster Theme

---

## Detecting Online Store 2.0 App Blocks (`shopify://apps/`)

Legacy Shopify app detectors only scan `Shopify.analytics` or `asyncLoad` script arrays, missing modern **Online Store 2.0 App Embeds & Section Blocks** that inject zero legacy script tags.

Shopify wraps OS 2.0 App Blocks in deterministic HTML comment boundaries:

```html
<!-- BEGIN app block: shopify://apps/judge-me-reviews/blocks/review_widget/... -->
...
<!-- END app block -->
```

See [`unmask-shopify-theme.js`](./unmask-shopify-theme.js) for a zero-dependency regex extractor, or use the **[Shopify App Detector](https://launchfastinco.com/themeradar/shopify-app-detector)** to combine HTML block scanning with live `PerformanceResourceTiming` network inspection.

---

## Quick Usage (Node.js)

```js
const { unmaskShopifyHtml } = require("./unmask-shopify-theme");

const sampleHtml = `
<script>
  window.Shopify = window.Shopify || {};
  Shopify.theme = {"name":"ACME Live v4.9","id":14982103,"theme_store_id":857,"role":"main","schema_name":"Impulse","schema_version":"7.6.0"};
</script>
<!-- BEGIN app block: shopify://apps/klaviyo-email-marketing-sms/blocks/form_embed/123 -->
`;

console.log(unmaskShopifyHtml(sampleHtml));
/*
{
  themeStoreId: 857,
  displayedThemeName: 'ACME Live v4.9',
  schemaName: 'Impulse',
  unmaskedBaseTheme: 'Impulse',
  developer: 'Archetype Themes',
  wasRenamedByMerchant: true,
  os2AppBlockHandles: [ 'klaviyo-email-marketing-sms' ]
}
*/
```

---

## Companion Developer Tools & Guides

- **[ThemeRadar Chrome Extension (Manifest V3, `activeTab` Only)](https://chromewebstore.google.com/detail/theme-detector-app-finder/cogphemnhdacnmidghkchippldoagkdn)** — Unmasks Shopify themes, 250-SKU public product CSVs, Top `#1–#6` Best-Sellers, WordPress child/parent themes, `/wp-json/` plugin namespaces, and live `#HEX` brand color palettes in 1 click.
- **[Shopify Horizon Theme Detector (`#2481`, Atelier, Savor, Ritual, Vessel & Trade)](https://launchfastinco.com/themeradar/horizon-shopify-theme-detector)**
- **[Shrine, Shrine Pro & Off-Store Shopify Theme Detector (`theme_store_id: null`)](https://launchfastinco.com/themeradar/shrine-shopify-theme-detector)**
- **[Shopify Theme Detector & Live URL Unmasker](https://launchfastinco.com/themeradar/shopify-theme-detector)**
- **[WordPress Child & Parent Theme Detector](https://launchfastinco.com/themeradar/wordpress-theme-detector)**
- **[WordPress Plugin & `/wp-json/` Namespace Detector](https://launchfastinco.com/themeradar/wordpress-plugin-detector)**
- **[Privacy Comparison: `activeTab` vs. Legacy `<all_urls>` Stack Inspectors](https://launchfastinco.com/themeradar/koala-inspector-wappalyzer-alternative)**

## License

Released under the [MIT License](./LICENSE). Maintained by LaunchFast Technologies. Not affiliated with or endorsed by Shopify Inc. or the WordPress Foundation.
