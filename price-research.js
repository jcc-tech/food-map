/* Published price references, checked 2026-12-31. Not live in-store quotes.
 * Match the original shop name and address to avoid cross-branch prices. */
(function(root){
'use strict';
const date='2026-12-31';
const delivery='外送菜單', article='食記', guide='網路價目';
const rows=[
['林記飯館','新興路38-8號',delivery,'招牌滷肉飯','https://guava.failover.uber.com/tw/store/林記飯館-東海店/cPlw_lLdX9OPgO-fM6-YTw?diningMode=DELIVERY',[['招牌滷肉飯',65],['瘦肉滷肉飯',65],['滷肉乾麵',65],['香滷排骨飯',110],['香滷排骨便當',165],['古早味雞腿便當',180]]],
['向宏魯肉飯','新興路38號',article,'小份魯肉飯；2026-10-27 用餐紀錄','https://sillycoupleblog.tw/taichung-longjing-food-xianghonglrf-2610/',[['魯肉飯（小）',40],['肉羹湯',40],['油豆腐',20]]],
['蛋白盒子東海店','新興路38-10號',delivery,'香煎蒙特婁雞胸餐盒','https://guava.failover.uber.com/tw/store/蛋白盒子健康餐盒-the-protein-box-東海店/SyOd2FkgRpiuRyZqYE0vhA',[['香煎蒙特婁雞胸餐盒',179],['醬濃香烤雞腿排餐盒',199],['私房滷牛腱餐盒',235],['檸檬雞腿排餐盒',189],['香煎海苔雞胸餐盒',179]]],
['如意餃子樓','台灣大道五段3巷39號',guide,'10 顆水餃；網路價目未標日期','https://www.taichung.io/tunghai/dh-047',[['水餃（10顆）',60],['酸辣湯',45],['炸醬麵',65],['鍋貼（6入）',50]]],
['鮮味豚骨拉麵','新興路東興巷58號',article,'雞腿豚骨拉麵；2025-06-19 用餐紀錄','https://evatravel.tw/umami-tonkotsu-ramen/',[['雞腿豚骨拉麵（豚骨湯）',140],['泡菜牛肉丼飯',120]]],
['豚將拉麵東海店','新興路東興巷3號',delivery,'招牌豚骨拉麵','https://apple-maps-app-clip.failover.ubereats.com/tw-en/store/豚將拉麵-東海店/1Qi-H-1XTA6dAMW_9ocWkg',[['招牌豚骨拉麵',165],['醬油拉麵',140],['味噌拉麵',170],['地獄拉麵',180],['特濃招牌拉麵',225]]],
['瓷麵苑','台灣大道五段3巷62弄18號',delivery,'招牌叉燒拉麵','https://airbnb.failover.uber.com/tw-en/store/瓷麵苑l拉麵l丼飯/VmYz-Pm8VHqMJvIcCxGLUw',[['招牌叉燒拉麵',180],['炙燒五花叉燒溫泉蛋丼飯',165],['壽喜燒五花牛溫泉蛋丼飯',185],['薑燒洋蔥豚肉溫泉蛋丼飯',175]]],
['四點半炒麵','新興路25號之2',delivery,'炒麵（大）','https://guava.failover.uber.com/tw-en/store/清晨四點半炒麵/JZdaUKPMXB-A0vtr9iN06w',[['炒麵（大）',65],['炒麵（小）',40],['肉燥飯（大）',55],['筍片湯',40],['隔間肉豬血湯',55]]],
['鳴門壽司','新興路1-5號',article,'2026-03 報導；10 個豆皮壽司按單價 9 元計算（非套餐）；來源地址為新興路東興巷1號之5','https://www.ctmanga.com/a/tai-zhong-dong-hai-shang-quan-ping-jie-shou-si-9yuan-qi-fo-xin-xian-xia-shou-juan-33yuan-jiu-neng-chi-dao.html',[['豆皮壽司（10個，按單價計）',90],['豆皮壽司（1個）',9],['海苔壽司（1個）',9],['鮮蝦手卷',33]]],
['湯鍋會24H','新興路48號',delivery,'勁香麻辣鍋','https://apple-maps-app-clip.failover.ubereats.com/tw-en/store/湯鍋會24h-台中東海店/Oqf_c6SPVbigWuOS5kdqZA',[['勁香麻辣鍋',190],['鴨血臭臭鍋',190],['海鮮鍋',200],['酸菜白肉鍋',220]]],
['亞丁尼義式麵屋','新興路15巷2號',delivery,'橘醬雙菇嫩雞麵','https://guava.failover.uber.com/tw/store/亞丁尼-東海店/KSI7VFcoXcG24ZBpD96bTQ?diningMode=DELIVERY',[['橘醬雙菇嫩雞麵',297],['奶油蒜香蛤蠣麵',311],['焗烤松子青醬雞肉麵',338]]],
['蘑菇Pasta','台灣大道五段3巷62弄22號',delivery,'青檸奶油鮮蝦義大利麵','https://www.ubereats.com/tw-en/store/蘑菇-pasta/yAfMsx9mQDCYgdP2_DgDBg',[['青檸奶油鮮蝦義大利麵',328],['濃起司焗烤麵',318],['溫煮雞肉野蔬沙拉',289]]],
['豆子洋食商行','新興路27巷16號',delivery,'唐揚雞佐明太子醬飯','https://testauth.failover.ubereats.com/tw-en/store/豆子洋食商行/pxBfdOeXQla9NVRknkKMbg',[['唐揚雞佐明太子醬飯',280],['豚肉野菜雜炊',280]]],
['口力口里日式咖哩食堂','遊園南路183號',delivery,'卡滋豬排咖哩飯','https://guava.failover.uber.com/tw-en/store/口力口里日式咖哩食堂/U0N_eNNQU1mwoMK0zQTfKQ',[['卡滋豬排咖哩飯',260],['燉雞咖哩飯',230],['燉嫩豬里肌咖哩飯',215],['焗烤燉雞咖哩飯',270]]],
['綠中海','新興路51-7號',delivery,'新馬娘惹咖哩雞肉椰漿飯','https://airbnb.failover.uber.com/tw-en/store/東海商圈-綠中海-新加坡馬來西亞料理/GEXVNlmkVuSZPU92aYZoyw',[['新馬娘惹咖哩雞肉椰漿飯',215],['椰香咖喱叻沙湯麵',259],['黯然銷魂叉燒飯',215],['咖哩尬抓餅（無肉）',110]]],
['沐鐵板燒','新興路24號',delivery,'蔥爆豬肉套餐；外送來源地址為新興路1巷24號','https://www.foodpanda.com.tw/restaurant/iyj7/mu-tie-ban-shao-tai-zhong-dong-hai-dian',[['蔥爆豬肉套餐',255],['蔥爆牛肉套餐',255],['泡菜牛肉套餐',285],['香蒜雞排套餐',315]]],
['愛將牛排東海店','新興路41號',delivery,'沙朗牛排','https://apple-maps-app-clip.failover.ubereats.com/tw-en/store/愛將平價牛排-東海店/d_zopVrIQr6yV-lllxO7bQ',[['沙朗牛排',269],['香煎雞排',269],['鐵板麵',149]]],
['阿蘭貝爾牛排廚房東海店','藝術街81巷5號',delivery,'US 平鐵牛排 8 盎司','https://guava.failover.uber.com/tw-en/store/阿蘭貝爾牛排廚房/Im3tII6iUAeSih1GAE3t2w',[['US平鐵牛排（8盎司）',599],['金磚菲力（8盎司）',659],['維京鮭魚雙排',399],['安可斯牛小排（10盎司）',899]]],
['皮耶小館','遠東街121號',article,'爐烤安格斯翼板牛排套餐；2025-04 食記','https://blog.triccsegg.com/2025/04/chez-pierre.html',[['爐烤美國安格斯翼板牛排（6盎司）套餐',890],['嫩煎澳洲小羔羊煎排套餐',990]]]
];
const records=rows.map(([name,addr,source,basis,priceURL,items])=>({name,addr,source,date,price:items[0][1],priceBasis:basis+(source===delivery?'；外送價，內用可能不同':'；非即時店家報價'),priceURL,menu:items.map(([name,price])=>({name,price}))}));
const lookup=new Map(records.map(r=>[r.name+'\n'+r.addr,r]));
function find(name,addr){const r=lookup.get(name+'\n'+addr);if(!r)return {price:null,source:'',date:'',priceBasis:'',priceURL:'',menu:[]};const {price,source,date,priceBasis,priceURL,menu}=r;return {price,source,date,priceBasis,priceURL,menu:menu.map(m=>({...m}))}}
const api={find,records};
if(typeof module!=='undefined')module.exports=api;else root.FoodPrices=api;
})(globalThis);
