# PlateCost

A free, open-source recipe costing and menu pricing calculator for independent restaurants and cafes.

## Current MVP
- Add and remove recipe ingredients
- Enter purchase pack quantity, recipe quantity used, pack price and usable yield
- Calculate ingredient cost using pack price × (recipe quantity ÷ pack quantity) ÷ usable yield
- Calculate batch and per-portion cost
- Calculate food-cost percentage from a menu selling price
- Estimate a menu price from a target food-cost percentage
- Export recipe costing to CSV
- Keep the current ingredient list in browser local storage
- Existing saved ingredient data is migrated into the new input format when loaded

## Run
Open `index.html` in a modern browser. No server, account, or build tools are required.

## Development
Requires Node.js 18 or newer. Run `npm test` and `npm run check`.

## Limitations
This is a planning calculator, not accounting, tax, or business advice. Pack quantity and recipe quantity must use matching units. Yield is the usable percentage after preparation or trimming. GST treatment, labour, packaging, overheads, additional waste, delivery commissions, discounts and changing supplier prices may need separate consideration. Data stays in one browser and is not backed up or synced.

## Roadmap
- [x] Pack-size and unit-based ingredient costing
- [x] Usable yield adjustment
- [ ] Multiple saved recipes and recipe library
- [ ] Sub-recipes and prepared components
- [ ] Supplier price history and cost-change alerts
- [ ] Labour, packaging, overhead and delivery-fee modelling
- [ ] Secure accounts, multi-location access and optional hosted plans

## Licence
MIT. See `LICENSE`.
