const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});try{
for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
const p=await b.newPage({viewport,reducedMotion:"reduce"});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8000/')?r.continue():r.abort());
await p.goto('http://127.0.0.1:8000/');await p.locator('.card').first().waitFor();
assert.equal(await p.locator('.card').count(),37);
assert.equal(await p.locator('.card .price').count(),19);
assert.equal(await p.locator('.card .none').count(),18);
await p.locator('#q').fill('四點半炒麵');
if(viewport.width<760)await p.locator('.card [data-more]').first().click();else await p.locator('.card').first().click();
assert.match(await p.locator('#detail').innerText(),/NT\$65/);
assert.match(await p.locator('#detail').innerText(),/NT\$40/);
assert.match(await p.locator('#detail').innerText(),/外送價，內用可能不同/);
assert.equal(new URL(await p.locator('#detail .price-source').getAttribute('href')).protocol,'https:');
await p.locator('[data-act=close]').click();await p.locator('#q').fill('');

assert.equal(await p.locator('#demo').count(),0);assert.equal(await p.locator('.card .category-photo').count(),37);
await p.locator('#view-cards').click();assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('full')),true);
await p.locator('#view-list').click();assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('list-mode')),true);
await p.locator('#view-map').click();await p.locator('.hero-dots [data-slide="1"]').click();assert.match(await p.locator('#hero-title').innerText(),/熱麵/);
await p.locator('.hero-dots [data-slide="0"]').click();
await p.locator('#daily-pick').click();await p.locator('#detail').waitFor();await p.locator('[data-act=close]').click();
await p.locator('#save-mode').click();assert.equal(await p.locator('#bar [data-b="100"]').getAttribute('aria-pressed'),'true');
await p.locator('#wheel-open').click();assert.ok(await p.locator('#wheel-options li').count()>0);assert.equal(await p.locator('#wheel-options b').evaluateAll(es=>es.every(e=>Number(e.textContent.replace(/[^0-9]/g,''))<=100)),true);
await p.locator('#wheel-spin').click();await p.locator('#wheel-view').waitFor();assert.match(await p.locator('#wheel-result').innerText(),/今天吃/);await p.locator('#wheel-view').click();await p.locator('#detail').waitFor();assert.match(await p.locator('#detail .box strong').innerText(),/NT\$[0-9]+/);await p.locator('[data-act=close]').click();await p.locator('#save-mode').click();assert.equal(await p.locator('#bar [data-b="0"]').getAttribute('aria-pressed'),'true');
await p.locator('#dice').click();await p.locator('#smart-real').uncheck();await p.locator('#smart-form button[type=submit]').click();
await p.locator('#detail').waitFor();
const href=await p.locator('#detail .place-link').getAttribute('href');const maps=new URL(href);assert.equal(maps.hostname,'www.google.com');assert.equal(maps.pathname,'/maps/search/');assert.equal(maps.searchParams.get('api'),'1');assert.ok(maps.searchParams.get('query').includes('台中市'));
await p.locator('[data-act=choose]').click();await p.locator('[data-act=choose][aria-pressed=true]').waitFor();
await p.locator('[data-act=favorite]').click();await p.locator('[data-act=meal]').click();
await p.locator('[data-act=close]').click();await p.locator('#personal').click();assert.equal(await p.locator('#planned-list .place-link').count(),1);assert.equal(await p.locator('#planned-list .place-link').getAttribute('href'),href);await p.locator('[data-clear-plan]').click();assert.equal(await p.locator('#planned-list .place-link').count(),0);assert.equal(await p.locator('#favorites-list .personal-row').count(),1);assert.equal(await p.locator('#history-list .personal-row').count(),1);
await p.locator('#personal-dashboard').click();await p.locator('#dashboard-panel').waitFor();assert.match(await p.locator('#dashboard-content').innerText(),/1 \/ 37/);assert.match(await p.locator('#dashboard-content').innerText(),/已解鎖/);await p.locator('#dashboard-panel [data-dialog-close]').click();
await p.locator('#openEdit').click();const row=p.locator('#rows .row').first();await row.locator('summary').click();await row.locator('[data-k=menu]').fill('測試餐點 | 100');await row.locator('[data-k=menu]').blur();await row.locator('[data-k=hours]').fill('1 | 11:00-14:00');await row.locator('[data-k=hours]').blur();
await p.locator('#closeEdit').click();await p.locator('#q').fill('林記飯館');await p.locator('.card').first().waitFor();
if(viewport.width<760)await p.locator('.card [data-more]').first().click();else await p.locator('.card').first().click();
assert.match(await p.locator('#detail').innerText(),/測試餐點/);
await p.locator('[data-act=close]').click();await p.locator('#community').click();await p.locator('#demo-name').waitFor();await p.locator('#demo-name').fill('測試成員');await p.locator('#demo-role').selectOption('member');await p.locator('#cloud-auth button[type=submit]').click();
await p.locator('#cloud-member').waitFor();await p.locator('#new-name').fill('展示測試店');await p.locator('#new-addr').fill('測試路');await p.locator('#new-type').fill('便當');await p.locator('#cloud-submit button').click();await p.locator('#cloud-submissions summary').filter({hasText:'展示測試店'}).waitFor();
await p.locator('#room-title').fill('今天吃什麼');await p.locator('#room-options').selectOption(['0','1']);await p.locator('#room-form button').click();await p.locator('[data-vote="0"]').click();await p.locator('[data-vote="0"][aria-pressed=true]').waitFor();
await p.locator('#cloud-logout').click();await p.locator('#demo-name').fill('測試管理員');await p.locator('#demo-role').selectOption('admin');await p.locator('#cloud-auth button[type=submit]').click();await p.locator('#cloud-submissions summary').filter({hasText:'展示測試店'}).click();p.once('dialog',d=>d.accept());await p.locator('[data-approve="true"]').click();await p.locator('#cloud-submissions summary').filter({hasText:'已通過'}).waitFor();
await p.locator('[data-vote="1"]').click();await p.locator('[data-vote="1"][aria-pressed=true]').waitFor();
await p.locator('#community-panel [data-dialog-close]').click();await p.locator('#rank-open').click();assert.ok(await p.locator('.rank-row').count()>=2);await p.locator('#rank-panel [data-dialog-close]').click();await p.locator('#theme').click();assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('dark')),true);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);await p.close();console.log('PASS',viewport);
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});

