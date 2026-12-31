/* Optional Supabase REST/Auth integration, with no privileged key in the browser. */
(function(root){
'use strict';
const c=root.FOOD_CLOUD||{}, url=String(c.url||'').replace(/\/$/,'');
const enabled=/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)&&!!c.publishableKey&&!String(c.publishableKey).startsWith('sb_secret_');
let session=null;
try{session=JSON.parse(sessionStorage.getItem('foodmap-cloud-session')||'null')}catch{}
function save(s){session=s;try{if(s)sessionStorage.setItem('foodmap-cloud-session',JSON.stringify(s));else sessionStorage.removeItem('foodmap-cloud-session')}catch{}}
async function request(path,init={}){
 if(!enabled)throw Error('尚未設定雲端服務');
 const headers={apikey:c.publishableKey,'Content-Type':'application/json',...init.headers};
 if(session?.access_token)headers.Authorization='Bearer '+session.access_token;
 const res=await fetch(url+path,{...init,headers});
 if(!res.ok){const error=await res.json().catch(()=>({}));throw Error(error.message||error.msg||error.error_description||'服務錯誤 '+res.status)}
 if(res.status===204)return null;const body=await res.text();return body?JSON.parse(body):null;
}
const auth=(path,body)=>request('/auth/v1/'+path,{method:'POST',body:JSON.stringify(body)});
const query=(table,params='')=>request('/rest/v1/'+table+'?'+params);
const insert=(table,body)=>request('/rest/v1/'+table,{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify(body)});
const rpc=(fn,body={})=>request('/rest/v1/rpc/'+fn,{method:'POST',body:JSON.stringify(body)});
async function login(email,password){save(null);const s=await auth('token?grant_type=password',{email,password});save(s);return s.user}
async function signup(email,password){save(null);const s=await auth('signup',{email,password});if(s.access_token)save(s);return s}
async function logout(){try{if(session)await auth('logout',{})}finally{save(null)}}
async function restore(){if(!session)return null;try{if(session.expires_at<=Date.now()/1000+60){const refresh=session.refresh_token;save(null);save(await auth('token?grant_type=refresh_token',{refresh_token:refresh}))}return await request('/auth/v1/user')}catch{save(null);return null}}
root.FoodCloud={enabled,login,signup,logout,restore,query,insert,rpc};
})(globalThis);
