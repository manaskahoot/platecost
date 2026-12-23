# PlateCost

A free, open-source recipe costing and menu pricing calculator for independent restaurants and cafes.

## Current MVP
- Add and remove recipe ingredients
- Enter the cost of each ingredient used in a batch
- Calculate batch cost and cost per portion
- Calculate food-cost percentage from a menu selling price
- Estimate a menu price from a target food-cost percentage
- Export recipe costing to CSV
- Keep the current ingredient list in browser local storage

## Run
Open `index.html` in a modern browser. No server, account, or build tools are required.

## Development
Requires Node.js 18 or newer. Run `npm test` and `npm run check`.

## Limitations
This is a planning calculator, not accounting, tax, or business advice. It does not automatically account for GST treatment, supplier pack sizes, yield loss, waste, labour, overheads, delivery commissions, discounts, or changing supplier prices. Review assumptions before using results to set prices. Data stays in one browser and is not backed up or synced.

## Roadmap
- Supplier pack-size and unit conversion support
- Yield and trim-loss calculations
- Labour, packaging, overhead and delivery-fee modelling
- Recipe library and menu engineering
- Supplier price history and cost-change alerts
- Secure accounts, multi-location access and optional hosted plans

## Licence
MIT. See `LICENSE`.