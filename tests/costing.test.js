const test=require('node:test');const assert=require('node:assert/strict');const {calculateCost,ingredientCost}=require('../costing.js');
test('calculates batch, portion, food cost and target price',()=>{const r=calculateCost([{cost:12},{cost:8}],4,25,30);assert.equal(r.batchCost,20);assert.equal(r.perPortion,5);assert.equal(r.foodCostPercent,20);assert.equal(Number(r.suggestedPrice.toFixed(2)),16.67);});
test('handles invalid and zero values safely',()=>{const r=calculateCost([{cost:'bad'},{cost:-4},{cost:3}],0,0,0);assert.equal(r.batchCost,3);assert.equal(r.perPortion,3);assert.equal(r.foodCostPercent,null);assert.equal(r.suggestedPrice,10);});
test('calculates ingredient cost from pack size and recipe quantity',()=>{assert.equal(ingredientCost({packQuantity:5,recipeQuantity:0.5,packCost:20,yieldPercent:100}),2);});
test('adjusts ingredient cost for preparation yield loss',()=>{assert.equal(Number(ingredientCost({packQuantity:1,recipeQuantity:1,packCost:10,yieldPercent:80}).toFixed(2)),12.5);});
test('returns zero when pack quantity is zero',()=>{assert.equal(ingredientCost({packQuantity:0,recipeQuantity:1,packCost:10,yieldPercent:100}),0);});
