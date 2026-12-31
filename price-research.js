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
['皮耶小館','遠東街121號',article,'爐烤安格斯翼板牛排套餐；2025-04 食記','https://blog.triccsegg.com/2025/04/chez-pierre.html',[['爐烤美國安格斯翼板牛排（6盎司）套餐',890],['嫩煎澳洲小羔羊煎排套餐',990]]],
["炒飯英雄東海店","新興路38-7號","歷史存檔","2021-10-11 愛食記均消；同址另有新店外送紀錄，原店現況未確認","https://www.ifoodie.tw/restaurant/617371ba781cc03d95135cbd-炒飯英雄-東海店",[["食記均消",100]],true],
["立揚快餐","新興路51巷17號","網路參考","2019-10-07 愛食記均消（舊價）","https://ifoodie.tw/restaurant/5d9aa6232261391fc597fbaa",[["食記均消",80]],true],
["開品快餐","新興路39-5號","網路參考","2019 年食記便當均價；當時文章地址新興路39號，非最新菜單","https://boda88.pixnet.net/blog/posts/13273628348",[["便當均價",65]],true],
["張家飯館","新興路51-1號","網路參考","2024 年食記多數餐點 95 元起","https://lulu6915853.pixnet.net/blog/posts/11406777269",[["便當起價",95]],true],
["鴨子二店","台灣大道五段3巷62弄46號","網路參考","2021-05-03 食記泡菜燒烤豬肉飯","https://lanterndogs.wordpress.com/2021/05/03/wendy-273/",[["泡菜燒烤豬肉飯",80],["日式燒烤豬肉飯",80],["炸蝦排飯",65],["日式大阪雞排飯",75]]],
["呷弁当","新興路18巷1號","同類參考","未找到本店價目；同商圈林記飯館香滷排骨便當外送價，非本店售價","https://guava.failover.uber.com/tw/store/林記飯館-東海店/cPlw_lLdX9OPgO-fM6-YTw?diningMode=DELIVERY",[["其他店便當",165]],true],
["仁星素食自助餐","新興路22巷1弄2號","同類參考","未找到本店價目；台中驛泰豐蔬食滷味素鱈魚便當外送價，非本店售價","https://airbnb.failover.uber.com/tw/store/驛泰豐蔬食滷味/sIO12RoRUMCl1cxwqfTbPg",[["其他店素食便當",120]],true],
["金晴川拉麵","新興路51巷11-1號","網路參考","2023-07-13 愛食記均消","https://ifoodie.tw/restaurant/64afc08633ebbf3a3eeaf2d9",[["食記均消",160]],true],
["聞香牛肉麵","新興路31-2號","網路參考","網友評論滿漢牛肉麵 150 元，評論日期未確認","https://footinder.app/places/64275cdb29ba5eb673d21dd3",[["滿漢牛肉麵",150]]],
["麵饌","台灣大道五段3巷3號","網路參考","2020-10-23 愛食記均消（舊價）","https://ifoodie.tw/restaurant/59bf84402261397eb0fd3b10",[["食記均消",80]],true],
["京川鍋物","新興路18-1號","外送菜單","經典原味鍋 204 元起；foodpanda 東海店，另有包材費","https://www.foodpanda.com.tw/restaurant/fbru/jing-chuan-guo-wu-tai-zhong-dong-hai-dian",[["經典原味鍋（起）",204],["東北酸菜鍋（起）",228],["韓式泡菜鍋（起）",228],["食補藥膳鍋（起）",240]]],
["三媽臭臭鍋","新興路59號","品牌參考","2026-04-01 品牌調漲報導：基本鍋 170 元起；東海分店實價未確認","https://news.tvbs.com.tw/life/3150662",[["品牌基本鍋起價",170]],true],
["淬麻香東海店","新興路東興巷17號","歷史存檔","2018 年東海店食記麻香乾拌麵套餐；文章標註已停業","https://duck303088.pixnet.net/blog/posts/9462760802",[["麻香乾拌麵套餐",55]]],
["越食坊","台灣大道五段3巷40號","網路參考","2026 年熱血台中食記牛肉炒河粉","https://taiwan17go.com/yueshifang/",[["牛肉炒河粉",100],["牛肉酸辣湯",100]]],
["橘采屋","新興路22巷1號","同類參考","未找到本店價目；東海 UIS PIZZA COFFEE 瑪格麗特披薩外送價，非本店售價","https://airbnb.failover.uber.com/tw-en/store/uis-pizza-coffee/VfEp814xVdaoOLEk7BRKsQ",[["其他店披薩",299]],true],
["三義客家傳統米食","新興路22巷1弄1之12號","歷史存檔","2014 年自由時報乾粄條小份；老食記，現況未確認","https://playing.ltn.com.tw/article/6469",[["乾粄條（小）",40],["鹹湯圓",40]]],
["饌番天","東海別墅商圈","歷史存檔","2013 年食記豬肉炒飯；來源新興路14巷2號，文章標註已歇業","https://llafcdll2.pixnet.net/blog/posts/9358380074",[["豬肉炒飯",65],["紅醬炒雞肉義大利麵",70],["濃湯",29]]],
["阿源肉羹店","新興路","歷史存檔","2012-01-30 食記鮮魚拉麵；來源地址新興路4號之13，現況未確認","https://llafcdll2.pixnet.net/blog/posts/9358383977",[["鮮魚拉麵",60],["綜合羹麵",40],["綜合羹",35],["細麵",25]]],
["麻古茶坊東海店","新興路64號","外送菜單","高山金萱茶","https://www.ubereats.com/tw/store/麻古茶坊macu-tea-東海店/7lREUDiiQ5u92XziO-lQBg",[["高山金萱茶",40],["翡翠柳橙",85]]],
["八曜和茶東海店","新興路3-2號","外送菜單","八曜和茶","https://www.ubereats.com/tw/store/八曜和茶-台中龍井東海門市/gmzZ9ZDSR5iV72_MpEELHg",[["八曜和茶",43],["柚香覺醒307",77],["和風308",58],["308炙燒濃乳",79]]],
["草根豐味綠豆沙牛乳東海店","新興路3之1號","外送菜單","綠豆沙牛乳","https://www.ubereats.com/tw/store/草根豐味綠豆沙牛乳專門店-東海店/A2TC2C-6RhyvTeCotTkEQg",[["綠豆沙牛乳",60],["綠豆沙",50],["冬瓜茶",45],["檸檬楊桃",55]]],
["紅仔標紅茶冰","新興路17號","外送菜單","鳳梨青茶","https://www.ubereats.com/tw/store/東海商圈-紅仔標紅茶冰/n_LE16Z-XI2JtY5oUB8EeA",[["鳳梨青茶",57],["愛玉鳳梨冰茶",62],["芭樂檸檬金萱",62]]],
["迷客夏東海店","新興路38-4號","外送菜單","珍珠大正紅茶拿鐵","https://www.ubereats.com/tw/store/迷客夏-milksha-臺中東海店/aWMQ-009XxSjbUDePNZrfA",[["珍珠大正紅茶拿鐵",90],["手炒黑糖鮮奶",95],["冬瓜麥茶",80]]],
["老賴茶棧東海店","新興路45之1號","外送菜單","豆香紅茶","https://www.ubereats.com/tw/store/老賴茶棧-台中東海店/QHc_dIPuVWiuFM1l8Jf7Qw",[["豆香紅茶",60],["太后牛乳",70],["蜂蜜烏龍",65]]],
["85度C東海店","新興路7巷2-1號","外送菜單","美式咖啡","https://www.ubereats.com/tw/store/85度c-東海店/MjxVfFG4XhaK7QSZu-Cocg",[["美式咖啡",78],["拿鐵咖啡",102],["招牌咖啡",90],["桑椹紅茶",66]]]
];
const records=rows.map(([name,addr,source,basis,priceURL,items,noMenu])=>({name,addr,source,date,price:items[0][1],priceBasis:basis+(source===delivery?'；外送價，內用可能不同':'；非即時店家報價'),priceURL,menu:noMenu?[]:items.map(([name,price])=>({name,price}))}));
const lookup=new Map(records.map(r=>[r.name+'\n'+r.addr,r]));
function find(name,addr){const r=lookup.get(name+'\n'+addr);if(!r)return {price:null,source:'',date:'',priceBasis:'',priceURL:'',menu:[]};const {price,source,date,priceBasis,priceURL,menu}=r;return {price,source,date,priceBasis,priceURL,menu:menu.map(m=>({...m}))}}
const api={find,records};
if(typeof module!=='undefined')module.exports=api;else root.FoodPrices=api;
})(globalThis);
