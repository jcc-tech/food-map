/* Local classroom prototype. Identity and role selection are simulated, not security. */
(function(root){
'use strict';
const K='foodmap-demo-community-v1',P='foodmap-demo-profile-v1';
let db={stores:[],submissions:[],rooms:[],votes:[],audit:[],posts:[]},user=null;
try{db={...db,...JSON.parse(localStorage.getItem(K)||'{}')};user=JSON.parse(localStorage.getItem(P)||'null')}catch{}
const save=()=>localStorage.setItem(K,JSON.stringify(db));
const id=()=>crypto.randomUUID();
const now=()=>new Date().toISOString();
function requireUser(){if(!user)throw Error('請先選擇展示身分')}
function moderate(){requireUser();if(!['admin','editor'].includes(user.role))throw Error('此展示身分無審核權限')}
async function login(name,role){name=String(name).trim().slice(0,30);if(!name||!['member','editor','admin'].includes(role))throw Error('請輸入暱稱並選擇身分');user={id:role+':'+name,name,role};localStorage.setItem(P,JSON.stringify(user));return user}
async function logout(){user=null;localStorage.removeItem(P)}
async function query(table,params=''){
 if(table==='food_stores')return db.stores;
 requireUser();
 if(table==='food_submissions')return db.submissions.filter(s=>user.role!=='member'||s.author===user.id).slice().reverse();
 if(table==='food_rooms'){const wanted=new URLSearchParams(params).get('id');return db.rooms.filter(r=>!wanted||'eq.'+r.id===wanted).slice().reverse()}
 if(table==='food_audit'){moderate();return db.audit.slice().reverse()}
 throw Error('未知展示資料');
}
async function insert(table,data){
 requireUser();let row={...data,id:id(),created_at:now()};
 if(table==='food_submissions'){row={...row,author:user.id,status:'pending'};db.submissions.push(row)}
 else if(table==='food_rooms'){if(!trimText(data.title,100)||data.options.length<2||data.options.length>10||new Set(data.options.map(o=>o.key)).size!==data.options.length)throw Error('請選擇 2–10 間');db.rooms.push(row)}
 else throw Error('不支援此操作');save();return [row];
}
async function rpc(fn,p={}){
 requireUser();
 if(fn==='food_role')return user.role;
 if(fn==='food_review'){
  moderate();const s=db.submissions.find(x=>x.id===p.submission);if(!s||s.status!=='pending')throw Error('投稿已處理');
  if(p.approve){const old=db.stores.find(x=>x.store_key===s.store_key);if((old?.revision||0)!==s.expected_revision)throw Error('版本衝突，請重新投稿');
   const next={store_key:s.store_key,data:s.data,revision:(old?.revision||0)+1};
   db.stores=db.stores.filter(x=>x.store_key!==s.store_key).concat(next);
   db.audit.push({store_key:s.store_key,actor:user.name+'（'+user.role+'）',before_data:old?.data||null,after_data:s.data,created_at:now()});
  }
  s.status=p.approve?'approved':'rejected';save();return null;
 }
 if(fn==='food_vote'){const room=db.rooms.find(x=>x.id===p.room);if(!room||!Number.isInteger(p.pick)||p.pick<0||p.pick>=room.options.length)throw Error('無效選項');db.votes=db.votes.filter(x=>x.room!==p.room||x.user!==user.id);db.votes.push({room:p.room,user:user.id,choice:p.pick});save();return null}
 if(fn==='food_unvote'){if(!db.rooms.some(x=>x.id===p.room))throw Error('投票室不存在');db.votes=db.votes.filter(x=>x.room!==p.room||x.user!==user.id);save();return null}
 if(fn==='food_tally'){const votes=db.votes.filter(x=>x.room===p.room);return [...new Set(votes.map(x=>x.choice))].map(choice=>({choice,total:votes.filter(x=>x.choice===choice).length,mine:votes.some(x=>x.choice===choice&&x.user===user.id)}))}
 throw Error('未知操作');
}
function trimText(value,max){return String(value??'').trim().slice(0,max)}
async function feed(){requireUser();return db.posts.slice().reverse().map(p=>({...p,likes:p.likes.length,mine:p.likes.includes(user.id),owned:p.author===user.id,comments:p.comments.map(c=>({...c}))}))}
async function post(storeKey,content){requireUser();const body=trimText(content,240);if(!body||!storeKey)throw Error('請選擇店家並輸入心得');if(db.posts.length>=100)throw Error('本機動態已達上限（100 則）');db.posts.push({id:id(),author:user.id,name:user.name,storeKey,body,created_at:now(),likes:[],comments:[]});save()}
async function react(postId){requireUser();const p=db.posts.find(x=>x.id===postId);if(!p)throw Error('動態不存在');p.likes=p.likes.includes(user.id)?p.likes.filter(x=>x!==user.id):[...p.likes,user.id];save()}
async function comment(postId,content){requireUser();const p=db.posts.find(x=>x.id===postId),body=trimText(content,160);if(!p||!body)throw Error('請輸入留言');if(p.comments.length>=50)throw Error('此則動態留言已達上限');p.comments.push({id:id(),name:user.name,body,created_at:now()});save()}
async function removePost(postId){requireUser();const p=db.posts.find(x=>x.id===postId);if(!p||p.author!==user.id)throw Error('只能刪除自己的動態');db.posts=db.posts.filter(x=>x.id!==postId);save()}
function localPopularity(){const out={};for(const v of db.votes){const k=db.rooms.find(r=>r.id===v.room)?.options[v.choice]?.key;if(k)out[k]=(out[k]||0)+1}return out}
root.FoodCloud={enabled:true,login,logout,restore:async()=>user,query,insert,rpc,localPopularity,feed,post,react,comment,removePost};
})(globalThis);

