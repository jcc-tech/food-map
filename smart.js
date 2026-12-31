(function(root){
'use strict';
const key=s=>JSON.stringify([s.name,s.addr]);
const referenceOnly=s=>['同類參考','品牌參考','歷史存檔'].includes(s.source);
function candidates(rows,prefs,history,previous,now=Date.now()){
 const cutoff=now-Number(prefs.days||0)*86400000;
 const recent=new Set(history.filter(h=>h.at>=cutoff).map(h=>h.key));
 return rows.filter(s=>s.price!=null&&!referenceOnly(s)&&(s.type!=='飲料咖啡'||prefs.includeDrinks||prefs.types.includes('飲料咖啡'))&&(!prefs.budget||s.price<=prefs.budget)&&
 (!prefs.realOnly||s.source!=='示範')&&(!prefs.favoritesOnly||prefs.favorites.includes(key(s)))&&
 (!prefs.types.length||prefs.types.includes(s.type))&&
 (!prefs.openOnly||prefs.openLabel(s.hours).startsWith('營業中'))&&
 (!prefs.days||!recent.has(key(s)))&&(!prefs.avoidRecommended||!prefs.recommended.includes(key(s))))
 .sort((a,b)=>key(a).localeCompare(key(b))).filter((s,i,a)=>a.length===1||key(s)!==previous);
}
function choose(rows,prefs,history,previous,now=Date.now(),random=Math.random){
 return candidates(rows,prefs,history,previous,now).map(s=>({s,r:random()})).sort((a,b)=>a.r-b.r)[0]?.s||null;
}
const api={key,choose,candidates,referenceOnly};
if(typeof module!=='undefined')module.exports=api;else root.FoodSmart=api;
})(globalThis);

