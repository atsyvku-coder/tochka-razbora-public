'use strict';

function intakeAmount(value){
  const n=typeof value==="number"?value:typeof value==="string"&&value.trim()?Number(value.replace(",",".")):NaN;
  return Number.isFinite(n)&&n>=0&&n<=100000000?n:null;
}

function marketplaceEconomy(price,cost,minimum,manual,quote,fallback,overrides){
  price=intakeAmount(price); cost=intakeAmount(cost); minimum=intakeAmount(minimum);
  if(!price)price=null;
  if(quote?.price!==price)quote=null;
  const lines=[];
  const add=(key,confirmed,percentage=false)=>{
    const explicit=intakeAmount(overrides?.[key]);
    const actual=explicit===null?intakeAmount(confirmed):null;
    const entered=explicit??intakeAmount(manual?.[key]);
    const assumed=intakeAmount(fallback?.[key]);
    const value=actual??entered??assumed;
    const source=explicit!==null?"Переопределение детали":actual!==null?"Тариф API":entered!==null?"Введено в настройках":assumed!==null?"Подстановка":"Нет данных";
    const amount=actual!==null||!percentage?value:price===null||value===null?null:price*value/100;
    lines.push({key,min:amount,max:amount,source,rate:actual===null&&percentage?value:null});
  };
  add("fee",quote?.feeMoney??(quote?.fee==null?null:price*quote.fee/100),true);
  add("acquiring",quote?.acquiringMoney,true);
  if(quote?.shipping&&intakeAmount(overrides?.logistics)===null){
    lines.push({key:"logistics",min:quote.shipping.min,max:quote.shipping.max,source:"Диапазон API",rate:null});
  }else add("logistics",quote?.logistics);
  add("packing");
  add("tax",null,true);
  add("promotion",null,true);
  add("returns",null,true);
  add("other",quote?.otherMoney);
  const rates=lines.reduce((sum,line)=>sum+(line.rate??0),0);
  if(price===null||cost===null||rates>=100||lines.some(line=>line.min===null||line.max===null)){
    return {status:"unknown",lines};
  }
  const margin=key=>Math.round((price-cost-lines.reduce((sum,line)=>sum+line[key],0))*100)/100;
  const min=margin("max"),max=margin("min");
  const status=max<0?"loss":min<0||minimum===null?"unknown":min>0&&min>=minimum?"profitable":"low";
  // An exact-price API quote cannot be extrapolated to other prices.
  const thresholds=!quote?{
    breakEven:Math.ceil((cost+lines.filter(line=>line.rate===null).reduce((sum,line)=>sum+line.max,0))/(1-rates/100)-1e-9),
    target:minimum===null?null:Math.ceil((minimum+cost+lines.filter(line=>line.rate===null).reduce((sum,line)=>sum+line.max,0))/(1-rates/100)-1e-9),
  }:null;
  return {status,lines,min,max,thresholds};
}

module.exports={intakeAmount,marketplaceEconomy};
