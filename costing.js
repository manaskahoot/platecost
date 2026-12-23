(function(root){
  'use strict';
  function number(value){const parsed=Number(value);return Number.isFinite(parsed)&&parsed>=0?parsed:0;}
  function calculateCost(ingredients, portions, sellingPrice, targetPercent){
    const batchCost=(Array.isArray(ingredients)?ingredients:[]).reduce((sum,item)=>sum+number(item.cost),0);
    const servingCount=Math.max(1,Math.floor(number(portions)||1));
    const price=number(sellingPrice);
    const target=Math.min(100,Math.max(1,number(targetPercent)||30));
    const perPortion=batchCost/servingCount;
    return {batchCost,perPortion,foodCostPercent:price>0?(perPortion/price)*100:null,suggestedPrice:perPortion/(target/100)};
  }
  const api={number,calculateCost};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.PlateCostMath=api;
})(typeof globalThis!=='undefined'?globalThis:window);