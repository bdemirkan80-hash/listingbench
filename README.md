# ListingBench

An independent, open-source, privacy-first toolkit for marketplace sellers. Built for sellers who want to review listing details and estimate order profit before publishing.

## Features

- **Listing checker:** counts title characters, flags tags longer than 20 characters or more than 13 tags, checks supported characters, identifies duplicates, and gives a title-length suggestion.
- **Tag workspace:** accepts comma-separated or multiline tags, previews character counts, removes exact case-insensitive duplicates, copies tags, and exports plain text.
- **Profit estimator:** estimates revenue, costs, percentage fees, fixed per-order and per-item fees, margin and profit per unit. Supports quantities, item discounts and separate buyer-paid and seller-paid shipping.
- **Local-first:** runs entirely in your browser; no API key, account, backend, tracking or dependency install. Inputs are saved in the browser when local storage is available and can be cleared.

## Get started

Open `index.html` in any modern browser. The project is static and can also be hosted using GitHub Pages (Settings → Pages → Deploy from a branch → main → /root).

## Run tests

Requires Node.js 18+ only (no external dependencies).

```sh
node --test tests/core.test.mjs
```

## Rules and limitations

The checker uses Etsy's published [listing guidance](https://help.etsy.com/hc/en-us/articles/115015628707-How-to-Create-a-Listing) and [tag rules](https://help.etsy.com/hc/en-us/articles/360000336307-How-to-Use-Tags-to-Get-Found-in-Search), checked December 2026. Title word count and filling all tag slots are suggestions, not publication requirements. Character support is based on the published tag list. A successful check does not establish legal compliance, demand, or search ranking. Sample tags are illustrative and do not claim search-volume data.

The profit calculator is a configurable planning model. Use the same currency for every field. Example fee values are not current Etsy rates. The percentage fee is applied to total discounted item revenue and buyer-paid shipping; actual fee bases and additional costs may differ. Enter your own fee estimates and add any additional costs. It does not account automatically for taxes, regional rates, exchange rates, or advertising. It is not an authoritative payout or tax calculator.

## Contributing

Issues and pull requests are welcome. Please include a reproducible example for bug reports and update or add tests for changes to validation or calculation logic. Do not share customer names, addresses, order identifiers, payment data, or credentials in issues.

Potential improvements: localization, seller-configurable fee presets, bulk listing import, keyboard/accessibility tests, and customizable character limits for other marketplaces.

## License

Released under the MIT License. Not affiliated with Etsy, and does not use Etsy's logo or access seller accounts.
