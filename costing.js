(function(root){
  'use strict';
  function number(value){const parsed=Number(value);return Number.isFinite(parsed)&&parsed>=0?parsed:0;}
  function ingredientCost(item){
    if(item && item.packCost!==undefined){
      const packQuantity=number(item.packQuantity);
      const recipeQuantity=number(item.recipeQuantity);
      const usableYield=Math.min(100,Math.max(1,number(item.yieldPercent)||100))/100;
      if(packQuantity<=0)return 0;
      return number(item.packCost)*(recipeQuantity/packQuantity)/usableYield;
    }
    return number(item&&item.cost);
  }
  function calculateCost(ingredients, portions, sellingPrice, targetPercent){
    const list=Array.isArray(ingredients)?ingredients:[];
    const batchCost=list.reduce((sum,item)=>sum+ingredientCost(item),0);
    const servingCount=Math.max(1,Math.floor(number(portions)||1));
    const price=number(sellingPrice);
    const target=Math.min(100,Math.max(1,number(targetPercent)||30));
    const perPortion=batchCost/servingCount;
    return {batchCost,perPortion,foodCostPercent:price>0?(perPortion/price)*100:null,suggestedPrice:perPortion/(target/100)};
  }
  const api={number,ingredientCost,calculateCost};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.PlateCostMath=api;
})(typeof globalThis!=='undefined'?globalThis:window);
