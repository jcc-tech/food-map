/* Campus features: all calculations use data already entered on this browser. */
(function(root){
'use strict';
const key=s=>JSON.stringify([s.name,s.addr]);
const monthKey=(at=Date.now())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit'}).format(at);
const dateKey=(at=Date.now())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(at);
function category(type=''){
 if(/飲料|咖啡/.test(type))return 9;
 if(/火鍋|麻辣/.test(type))return 2;
 if(/水餃/.test(type))return 7;
 if(/咖哩/.test(type))return 8;
 if(/牛排|鐵板/.test(type))return 5;
 if(/日式|壽司/.test(type))return 3;
 if(/義大利|披薩|異國|越南|新馬/.test(type))return 4;
 if(/麵|拉麵/.test(type))return 1;
 if(/素食|健康/.test(type))return 6;
 return 0;
}
const labels=['台式飯食','麵食','火鍋麻辣','日式料理','異國料理','牛排鐵板','健康素食','水餃','日式咖哩','飲料咖啡'];
function daily(rows,at=Date.now()){
 const list=rows.filter(s=>s.type!=='飲料咖啡'&&s.price!=null&&!['同類參考','品牌參考','歷史存檔'].includes(s.source)).slice().sort((a,b)=>key(a).localeCompare(key(b)));
 let hash=0;for(const ch of dateKey(at))hash=(Math.imul(hash,31)+ch.charCodeAt(0))>>>0;
 return list.length?list[hash%list.length]:null;
}
function stats(stores,history,at=Date.now()){
 const byKey=new Map(stores.map(s=>[key(s),s])), current=monthKey(at), explored=new Set(), types={}, counts={};
 let total=0, priced=0, meals=0, estimated=0, missing=0;
 for(const h of history){
  if(!Number.isFinite(h.at))continue;
  const s=byKey.get(h.key); if(s)explored.add(h.key);
  if(monthKey(h.at)!==current)continue;
  meals++;const type=labels[category(h.type||s?.type||'')];types[type]=(types[type]||0)+1;counts[h.key]=(counts[h.key]||0)+1;
  const snapshot=Object.hasOwn(h,'price'), p=snapshot?h.price:s?.price;
  if(Number.isFinite(p)&&p>0){total+=p;priced++;if(!snapshot||h.demo)estimated++}else missing++;
 }
 return {total,priced,meals,average:priced?Math.round(total/priced):0,estimated,missing,explored:explored.size,types,counts};
}
function sample(rows,n=8,random=Math.random){const a=rows.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
const api={key,category,labels,daily,stats,sample,dateKey};
if(typeof module!=='undefined')module.exports=api;else root.FoodCampus=api;
})(globalThis);
