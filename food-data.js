/* Optional, factual restaurant information. Unknown is not closed or free. */
(function(root){
'use strict';
const days=['','一','二','三','四','五','六','日'];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const photo=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}};
const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||'')&&Number.isFinite(Date.parse(v))?v:'';
const price=v=>v!==''&&v!=null&&Number.isInteger(Number(v))&&Number(v)>=1&&Number(v)<=3000?Number(v):null;
const clock=v=>/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v);
const hours=v=>Object.fromEntries(Object.entries(v&&typeof v==='object'?v:{}).filter(([k,a])=>/^[1-7]$/.test(k)&&Array.isArray(a)&&a.every(x=>Array.isArray(x)&&x.length===2&&clock(x[0])&&clock(x[1])&&x[0]!==x[1])));
function clean(s){return {photo:photo(s.photo),menu:Array.isArray(s.menu)?s.menu.slice(0,100).filter(m=>m&&text(m.name,100)).map(m=>({name:text(m.name,100),price:price(m.price)})):[],hours:hours(s.hours),discount:text(s.discount,300),verifiedAt:date(s.verifiedAt)}}
function parse(k,v){
 v=v.trim();
 if(k==='photo'){if(v&&!photo(v))throw Error('照片須使用有效的 HTTPS 網址');return photo(v)}
 if(k==='verifiedAt'){if(v&&!date(v))throw Error('請填有效日期');return date(v)}
 if(k==='discount')return text(v,300);
 if(k==='menu')return v?v.split(/\n/).filter(l=>l.trim()).map(l=>{const [name,p='',...rest]=l.split('|').map(x=>x.trim());if(!name||rest.length||(p&&price(p)==null))throw Error('菜單格式錯誤：名稱 | 1–3000 元（可不填價格）');return {name:text(name,100),price:price(p)}}).slice(0,100):[];
 if(k==='hours'){const out={};for(const l of v.split(/\n/).filter(l=>l.trim())){const m=l.trim().match(/^([1-7])\s*\|\s*(off|\d\d:\d\d-\d\d:\d\d)$/);if(!m)throw Error('營業時間格式錯誤');const d=m[1];if(m[2]==='off'){if(d in out)throw Error('同一天不能同時休息及營業');out[d]=[];continue}const pair=m[2].split('-');if(!pair.every(clock)||pair[0]===pair[1]||(d in out&&!out[d].length))throw Error('請確認營業時段');(out[d]??=[]).push(pair)}return out}
 throw Error('未知欄位');
}
function formatHours(h,edit=false){return Object.entries(hours(h)).flatMap(([d,a])=>a.length?a.map(p=>(edit?d+' | ':'週'+days[d]+' ')+p.join('-')):[edit?d+' | off':'週'+days[d]+' 休息']).join('\n')}
function openLabel(h,now=new Date()){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value])), d=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(p.weekday)+1, prev=d===1?7:d-1,t=p.hour+':'+p.minute;
 const current=h[d], prior=h[prev];
 if((current||[]).some(([a,b])=>a<b?t>=a&&t<b:t>=a)||(prior||[]).some(([a,b])=>a>b&&t<b))return '營業中（依登錄時段）';
 return current&&prior?'非營業時段':'營業時間待確認';
}
const api={clean,parse,formatHours,openLabel};
if(typeof module!=='undefined')module.exports=api;else root.FoodData=api;
})(globalThis);
