# 東海商圈美食地圖

使用 GitHub Pages 的靜態網站。既有內建店家名單及示範資料保留；未確認資料不會被補造。

## 本機使用
- `python -m http.server 8000`，開啟 http://localhost:8000/。
- 不需登入：地圖、搜尋、預算、團隊本機編輯、菜單、智慧選餐、收藏、用餐紀錄。
- `stores.js` 選填，格式 `window.STORES = [...];`，沒有檔案時採用既有名單。團隊編輯可匯出及合併；新欄位也會保留。
- 照片填合法可公開使用的 HTTPS 圖片網址；菜單每行填「名稱 | 價格」；營業時間以台灣時間、星期一=1 至星期日=7，每行如 `1 | 11:30-14:00`，休息填 `1 | off`。跨午夜允許 `5 | 20:00-02:00`。未填日期不是休息。
- 智慧選餐預設排除示範價格，若全站只有示範價格，可取消該限制體驗；推薦不代表營業時間或價格經獨立確認。收藏、用餐紀錄、個人偏好是本裝置資料（不跨裝置）。

## 雲端部署（選用 Supabase）
GitHub Pages 不提供伺服器或資料庫；Supabase 提供 Postgres、Auth、REST。未設定時，社群按鈕會提示，其他功能不受影響。
1. 建立 Supabase 專案，進入 SQL Editor，執行 `supabase/schema.sql`（新專案一次性初始化）。
2. 在 Authentication 啟用 Email/Password，設定 Site URL 為 GitHub Pages 網址（含 /food-map/），啟用 Email 驗證並設定發信服務。註冊後需確認郵件才可登入。
3. 將 Project URL（https://...supabase.co）與 **publishable key**（或 legacy anon key）填入 `cloud-config.js`，提交並部署。禁止使用 service_role / secret key。
4. 註冊首位管理員後，在 SQL Editor 手動設定權限：
   ```sql
   insert into public.food_roles(user_id,role)
   select id,'admin' from auth.users where email='替換成已確認的管理員Email'
   on conflict(user_id) do update set role=excluded.role;
   ```
   其他審核人員同樣設定為 editor。一般註冊者預設 member。角色只能由資料庫管理者配置，前端不能自行升權。
5. 管理員/編輯者從社群面板檢視投稿，確認後核准；核准以交易方式同步店家版本與稽核記錄。版本衝突時拒絕舊投稿並重新整理後再送出。原始資料不必匯入，公開資料與內建名單以店名＋地址合併；同裝置尚未清除的本機草稿會覆蓋公開資料的相應欄位。
6. 新增店家可直接在社群投稿基本資料，經審核後出現在地圖清單，再由團隊編輯補齊資料與位置。既有店家資料也先從團隊編輯草稿送出審核。示範價格與座標不會送出。
7. 投票室為已登入用戶公開的社群投票室（不是私密房間）；每帳號可改投，但只計一票；提供連結及手動更新票數。請勿用私人資訊作為投票標題。
8. 合併 PR 之後，維持既有 Pages main 分支部署設定即可。

### 權限
匿名使用者只讀已公布店家；一般成員可投稿、看自己的投稿、開投票及投票；編輯者及管理員可核准/拒絕、查看稽核；角色需在 Supabase SQL Editor 授予。RLS 控制資料存取，審核與投票使用限制權限的 RPC。

## 測試
- `node --test tests/data.test.cjs`：資料驗證、跨午夜營業時間、智慧選餐條件。
- 選用 Playwright：安裝 `playwright` 與 Chromium 後，在網站目錄啟動本機 HTTP server，再執行 `node tests/browser.cjs`（可設定 CHROMIUM_PATH）。測試桌面 1280×800 與手機 390×844 的主要流程和離線地圖降級。
- 雲端驗收：真實專案需另外測試一般成員的 RLS、投稿→核准→另一裝置公開讀取、版本衝突、兩帳號投票及不可自行升權。
