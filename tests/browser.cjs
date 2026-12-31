const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});try{
for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8000/')?r.continue():r.abort());
await p.goto('http://127.0.0.1:8000/');await p.locator('.card').first().waitFor();
assert.equal(await p.locator('.card').count(),37);
await p.locator('#dice').click();await p.locator('#smart-real').uncheck();await p.locator('#smart-form button[type=submit]').click();
await p.locator('#detail').waitFor();await p.locator('[data-act=favorite]').click();await p.locator('[data-act=meal]').click();
await p.locator('[data-act=close]').click();await p.locator('#personal').click();assert.equal(await p.locator('#favorites-list .personal-row').count(),1);assert.equal(await p.locator('#history-list .personal-row').count(),1);
await p.locator('#personal-panel [data-dialog-close]').click();
await p.locator('#openEdit').click();const row=p.locator('#rows .row').first();await row.locator('summary').click();await row.locator('[data-k=menu]').fill('測試餐點 | 100');await row.locator('[data-k=menu]').blur();await row.locator('[data-k=hours]').fill('1 | 11:00-14:00');await row.locator('[data-k=hours]').blur();
await p.locator('#closeEdit').click();await p.locator('#q').fill('林記飯館');await p.locator('.card').first().waitFor();
if(viewport.width<760)await p.locator('.card [data-more]').first().click();else await p.locator('.card').first().click();
assert.match(await p.locator('#detail').innerText(),/測試餐點/);
await p.locator('[data-act=close]').click();await p.locator('#community').click();assert.match(await p.locator('#cloud-status').innerText(),/尚未部署/);
await p.locator('#community-panel [data-dialog-close]').click();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);await p.close();console.log('PASS',viewport);
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
