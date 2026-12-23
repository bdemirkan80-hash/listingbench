# ListingBench

An independent, open-source, privacy-first workspace for marketplace sellers. ListingBench helps sellers check listing details, compare production partners, plan bulk quotes, understand Etsy fees and prepare for seasonal demand.

## Seller tools

| Tool | What it does |
| --- | --- |
| Listing checker | Counts title and tag characters, checks the 140/13/20 limits, flags duplicate or unsupported tags, and copies or exports tag text. |
| Profit estimator | Estimates order revenue, production, shipping, percentage fees, fixed fees, profit per item and margin. |
| Wholesale quote | Calculates order profit, the minimum price per item for a target profit margin, a conservative maximum discount, and quantity scenarios for 10, 25, 50 and 100 items. Models first-item and additional-item shipping separately. |
| Product catalog | Starts with seven editable tote and bag models. Enter two suppliers' real unit and shipping prices, compare landed costs, send a selected product to the wholesale quote, and import/export your catalog as JSON. Unknown prices remain blank rather than zero. |
| Etsy fees | Editable Türkiye fee model in USD or TRY, with user-entered exchange rate, transaction, payment processing, regulatory, listing, optional conversion, advertising and VAT assumptions. Transfer the modeled fee rates to the wholesale quote. |
| U.S. season planner | Calculates annual shopper-event dates, configurable publishing and last-order planning targets, custom dated events, and CSV export. |

No account, backend, API key, tracking, dependency install or network request is required to use the tools. Your entered costs, catalog, fee rates and planning data stay in local browser storage when available. Local backups can be exported as files; clear saved inputs from the footer. Browser storage can be lost when cookies/site data are cleared, and is not encrypted.

## Get started

Open `index.html` in any modern browser. The entire application is contained in that file. You can also host the repository using GitHub Pages: Settings → Pages → Deploy from a branch → main → /root.

### A practical wholesale workflow

1. Enter the real retail, production and first/additional shipping prices in **Product catalog**.
2. Set your order quantity to compare the two suppliers' landed costs.
3. Choose a supplier's **Use** button to load the selected product into **Wholesale quote**.
4. Enter buyer-paid shipping and your fee assumptions, set a target profit margin, and review the minimum price, margin and quantity scenarios.
5. If you sell from Türkiye, enter your own USD/TRY exchange rate in **Etsy fees**, adjust fee rates using your payment account, and transfer the estimated rates into the quote. Currency labels do not convert previously entered product costs. Verify all amounts are in the same currency.

## Run tests

Requires Node.js 18+ only (no dependencies).

```sh
node --test tests/*.test.mjs
```

Tests include calculation, validation, date and CSV boundaries, catalog comparisons, and script-level DOM smoke checks for initialization, tab switching, state persistence and input transfer. Smoke tests use a small DOM adapter and do not replace real-browser or accessibility testing.

## Rules and limitations

### Listing checks

The checker uses Etsy's [listing guidance](https://help.etsy.com/hc/en-us/articles/115015628707-How-to-Create-a-Listing) and [tag rules](https://help.etsy.com/hc/en-us/articles/360000336307-How-to-Use-Tags-to-Get-Found-in-Search). Title word count and using all tag slots are suggestions, not publication requirements. Tags use Etsy's published character guidance, and examples do not claim researched demand. A successful check does not establish legal compliance, demand or search ranking.

### Order estimates and fees

The general profit estimator and wholesale quote use configurable planning inputs, not actual account data. Percentage fees in the wholesale calculation apply to discounted item revenue plus buyer-paid shipping. The target margin uses the buyer's total payment as revenue; it is not a markup on cost. The quote's minimum unit price is rounded upward to two decimals. If the price floor exceeds the normal retail price, the target cannot be met with a discount under those assumptions.

The Türkiye defaults were checked against Etsy's official [fee overview](https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy), [payment processing rates](https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy), and [regulatory fee help](https://help.etsy.com/hc/en-us/articles/1500011073202-What-is-a-Regulatory-Operating-Fee) on December 23, 2026: 6.5% transaction, 6.5% plus 14 TRY payment processing, 1.67% regulatory, and 0.20 USD per listing charge. Update these manually when the published rates or your account change; currency conversion (normally 2.5% when applicable), VAT, and ads are optional editable inputs. No live exchange rate is assumed.

The detailed model adds buyer tax only to the payment-processing base; transaction and regulatory fees use seller revenue. Optional ad fees use a simplified percentage without automatic caps or attribution, and optional VAT is an approximation on all modeled fees. Deposit fees, varying tax bases and other payment account adjustments are not automatically handled. The fee transfer to wholesale assumes one listing charge per item and retains the entered buyer-tax processing charge as a fixed per-order amount. The number of listing charges is editable in the detailed model. Use your real payment statements before quoting. This is not an authoritative payout or tax calculator.

### Supplier catalog

Supplier names are editable examples; ListingBench does not know their prices, inventory, fulfillment terms or delivery dates. Shipping is modeled as the first-item charge plus each additional item's charge. A blank value is unknown. A known zero must be entered explicitly. No real customer data or supplier contracts are included.

### Season planner

Calendar dates include U.S. holiday dates (rather than the federal office observance dates; see [OPM's federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/)), Gregorian Easter, and conventional shopping events. School-related planning anchors are illustrative and vary by location. Add your specific event dates. Publish and last-order targets are calendar-day offsets, not official Etsy ranking advice or actual carrier guarantees. Check current shipping and production promises before relying on them. Black Friday and Cyber Monday are promotional events and do not receive a shipping cutoff.

## Contributing

Issues and pull requests are welcome. Please include a reproducible example and tests for changes. Do not share customer names, addresses, order identifiers, payment data, actual private supplier contracts or credentials in public issues.

See [CHANGELOG.md](CHANGELOG.md) for version changes.

## License

MIT License. Independent and not affiliated with Etsy or the named suppliers. ListingBench does not connect to seller accounts, access their data, or claim live keyword, supplier or marketplace analytics.
