const test=require('node:test'),assert=require('node:assert/strict'), data=require('../food-data.js'),smart=require('../smart.js');
test('unknown prices are null; unsafe photo URLs ignored',()=>{assert.deepEqual(data.clean({photo:'javascript:alert(1)',menu:[{name:'Meal',price:''}]}).menu,[{name:'Meal',price:null}]);assert.equal(data.clean({photo:'javascript:alert(1)'}).photo,'');assert.throws(()=>data.parse('photo','http://example.com/x'))});
test('operating hours, overnight, unknown, explicit closure',()=>{const h=data.parse('hours','1 | 20:00-02:00\n2 | off\n3 | off');assert.match(data.openLabel(h,new Date('2026-12-28T17:00:00Z')),/^營業中/);assert.equal(data.openLabel(h,new Date('2026-12-29T04:00:00Z')),'非營業時段');assert.equal(data.openLabel({},new Date()),'營業時間待確認');assert.throws(()=>data.parse('hours','7 | 99:00-01:00'))});
test('recommendation honors real-only, budget, preferences, history and no repetition',()=>{const a={name:'A',addr:'1',type:'飯',price:80,source:'菜單'},b={...a,name:'B',source:'示範'},c={...a,name:'C',price:200},d={...a,name:'D'};const p={budget:100,realOnly:true,types:['飯'],favoritesOnly:false,openOnly:false,days:3,avoidRecommended:true,recommended:[smart.key(d)],favorites:[]};assert.equal(smart.choose([a,b,c,d],p,[],null,1000000000),a);assert.equal(smart.choose([a,b,c,d],p,[{key:smart.key(a),at:999999999}],null,1000000000),null)});


const campus=require('../campus.js');
test('campus stats use Taipei month, snapshot price, unknown value, unique explored stores',()=>{const a={name:'A',addr:'1',type:'滷肉飯',price:160},b={name:'B',addr:'2',type:'拉麵',price:null};const at=Date.parse('2026-12-31T16:01:00Z');const h=[{key:campus.key(a),at,price:80,type:a.type,demo:true},{key:campus.key(a),at,price:90,type:a.type},{key:campus.key(b),at,price:null,type:b.type},{key:campus.key(a),at:at-120000,price:100}];const s=campus.stats([a,b],h,at);assert.equal(s.total,170);assert.equal(s.average,85);assert.equal(s.meals,3);assert.equal(s.missing,1);assert.equal(s.estimated,1);assert.equal(s.explored,2);assert.equal(s.types['台式飯食'],2)});
test('daily recommendation is deterministic and skips unknown prices; selection sample has unique stores',()=>{const a={name:'A',addr:'1',price:80},b={name:'B',addr:'2',price:null};assert.equal(campus.daily([a,b],0),a);assert.equal(campus.daily([b],0),null);assert.deepEqual(campus.sample([a,b],8,()=>0.9),[a,b]);assert.equal(campus.category('義大利麵'),4)});

const prices=require('../price-research.js'), fs=require('node:fs');
test('published price references match original stores; no fabricated fallback prices',()=>{
 const csv=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').match(/const CSV = `([\s\S]+?)`;/)[1];
 const stores=csv.split('\n').map(l=>l.split(','));
 const known=stores.map(([name,addr])=>prices.find(name,addr)).filter(r=>r.price!==null);
 assert.equal(stores.length,44);assert.equal(known.length,44);
 assert.equal(prices.records.length,known.length);
 for(const r of known){assert.equal(r.date,'2026-12-31');assert.ok(r.priceBasis);assert.equal(new URL(r.priceURL).protocol,'https:');if(r.menu.length)assert.equal(r.price,r.menu[0].price);assert.ok(r.menu.every(m=>m.price>0));assert.notEqual(r.source,'示範')}
 const r=prices.find('四點半炒麵','新興路25號之2');assert.equal(r.price,65);assert.equal(r.menu.find(m=>m.name==='炒麵（小）').price,40);
 assert.equal(prices.find('四點半炒麵','其他分店').price,null);assert.equal(prices.find('炒飯英雄東海店','新興路38-7號').price,100);
 assert.equal(known.filter(smart.referenceOnly).length,9);assert.equal(prices.find('呷弁当','新興路18巷1號').menu.length,0);assert.equal(prices.find('京川鍋物','新興路18-1號').price,204);
 assert.equal(campus.daily(prices.records.filter(smart.referenceOnly),0),null);
 assert.equal(smart.candidates(prices.records.filter(smart.referenceOnly),{budget:0,days:0,types:[],favorites:[],recommended:[]},[],null).length,0);
});

test('new drink stores have branch prices and separate recommendation category',()=>{const d=prices.find('麻古茶坊東海店','新興路64號');assert.equal(d.price,40);assert.equal(d.menu.length,2);assert.equal(prices.find('迷客夏東海店','新興路38-4號').price,90);const row={...d,name:'麻古茶坊東海店',addr:'新興路64號',type:'飲料咖啡'};const p={budget:100,types:[],favorites:[],recommended:[],days:0};assert.equal(smart.candidates([row],p,[],null).length,0);assert.equal(smart.candidates([row],{...p,includeDrinks:true},[],null).length,1);assert.equal(campus.daily([row],0),null);assert.equal(campus.labels[campus.category(row.type)],'飲料咖啡')});

test('inline scripts compile and social local profiles support reactions, comments and unvote',async()=>{
 const vm=require('node:vm'),crypto=require('node:crypto');const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);
 const saved=new Map(),ctx={crypto:{randomUUID:crypto.randomUUID},localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../demo-community.js'),'utf8'),ctx);
 const cloud=ctx.FoodCloud;await cloud.login('A','member');await cloud.post('店A','好吃');let [post]=await cloud.feed();await cloud.react(post.id);await cloud.comment(post.id,'推薦');assert.equal((await cloud.feed())[0].likes,1);
 const [room]=await cloud.insert('food_rooms',{title:'聚餐',options:[{key:'a',name:'A'},{key:'b',name:'B'}]});await cloud.rpc('food_vote',{room:room.id,pick:0});
 await cloud.login('B','member');await cloud.react(post.id);assert.equal((await cloud.feed())[0].likes,2);assert.equal((await cloud.feed())[0].owned,false);await assert.rejects(cloud.removePost(post.id));
 await cloud.rpc('food_vote',{room:room.id,pick:1});assert.equal((await cloud.rpc('food_tally',{room:room.id})).reduce((s,v)=>s+v.total,0),2);await cloud.rpc('food_unvote',{room:room.id});assert.equal((await cloud.rpc('food_tally',{room:room.id})).reduce((s,v)=>s+v.total,0),1);
 await cloud.react(post.id);assert.equal((await cloud.feed())[0].likes,1);await cloud.login('A','member');await cloud.removePost(post.id);assert.equal((await cloud.feed()).length,0);
});
