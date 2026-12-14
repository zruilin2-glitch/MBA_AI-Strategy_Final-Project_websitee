# HUDDLE Family

HUDDLE 零食的附屬 App：記錄家裡寵物、小孩和自己的健康（身高、體重、健康日誌、照片），可以直接買 HUDDLE 零食，之後會加上保險（HUDDLE Cover）。

- 介面全英文，風格照主專案的 `DESIGN.md` 與 `brand/tokens.css`（六色色票、Barlow Condensed＋Nunito Sans、pill 按鈕）。
- PWA：可以「加入主畫面」，開起來像一個 App。
- 不用註冊：每支手機打開時自動拿到一個訪客身分，各自只看得到自己家的資料。

## v6 更新：要做的事

1. **先**在 Supabase SQL Editor 重跑整份 `supabase/schema.sql`（成員多了長頸鹿與自訂物種、體重身高上限放寬）。
2. 再推上 `Huddle-APP`，Netlify 自動部署。
3. 已經打開過的手機：Cover → Sample family → Load（點兩下）。

內容：
- 成員類型：Dog、Cat、Kid / baby、Adult、Giraffe、Other（Other 可自己填物種）。
- 範例 Max 改成 5 歲公的網紋長頸鹿，體重約 980–1,045 kg、身高約 4.6–4.75 m（量到角的頂端）。
- 異常提醒：新體重或身高跟最近 5 筆相比，偏離平均 3 個標準差以上且差 5% 以上（紀錄少於 3 筆時：比上一筆差 10% 以上），就跳出提醒建議確認數字、詢問獸醫；清單與 PDF 也會標出 ⚠。只是統計比較，不是診斷。
- 「Fits my family」和官網串接只看 HUDDLE 商品支援的成員（人、小孩、狗、貓）。
- `sw.js` 版號 v6。

## v5 更新：要做的事

1. **先**在 Supabase SQL Editor 重跑整份 `supabase/schema.sql`（health_events 加照片欄位與新類型）。
2. 再推上 `Huddle-APP`，Netlify 自動部署。
3. 已經打開過的手機：Cover → Sample family → Load（點兩下）換成新範例。

內容：
- Health log 新增 Stool、Wound、Vomit、Appetite、Food 類型，有快速選項，可附照片。
- Vet report (PDF)：選日期範圍或勾選特定日期，選擇包含體重、紀錄、照片，用手機的列印「另存為 PDF」。
- 範例家庭的 Max 附示範照片（`family/samples/`）與 10 天的觀察紀錄。
- `sw.js` 版號 v5。

## v4 更新：要做的事

- 只有前端改動，Supabase 不用動；推上 `Huddle-APP` 後 Netlify 自動部署。
- 商品圖改用官網的真實照片（`/products.json` 的 `photos`）：列表和購物車用第一張，點開商品可以左右滑看全部照片。
- 照片載不到（離線）時，自動退回原本畫的包裝。
- `sw.js` 版號 v4。

## v3 更新：要做的事

1. Supabase → SQL Editor → 整份 `supabase/schema.sql` 重跑（訂單編號改成「每個人各自不重複」）。
2. 把 `family/` 的檔案推上 `Huddle-APP` 分支，Netlify 會自動部署一次。

內容（接在 #17 官網串接之後）：
- 修正：重新整理後購物車被清空（購物車在官網商品載入前就被過濾掉）。
- 按「Check out on HUDDLE」不再立刻清空購物車；官網下單完成、帶著訂單回到 app 時才清空。沒結帳就回來，東西還在。
- 離線備用商品換成官網現在的 6 項；讀官網 `/products.json` 最多等 4 秒，和載入家庭資料同時進行。
- 官網傳來的商品文字一律轉義後才顯示。
- 補回 v2：Netlify 標籤不再蓋住下方分頁列；成員列第一個人不被切掉。
- `sw.js` 版號 v3。

## v1 更新：要做的事

1. Supabase → SQL Editor → 貼上整份 `supabase/schema.sql` → Run
2. Supabase → Authentication → Sign In / Providers → 打開 **Allow anonymous sign-ins**
3. 把 `config.js` 填好（第一次才要）
4. 整個資料夾拖到 Netlify **Deploys** 上傳

---

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 畫面骨架（Family／Shop／Cover 三個分頁＋中間的記錄按鈕） |
| `styles.css` | 全部樣式，支援深色模式 |
| `app.js` | 所有畫面與互動 |
| `store.js` | 資料層：示範模式與 Supabase 模式共用同一組介面 |
| `config.js` | **唯一需要手動改的檔案** |
| `sw.js` | 離線快取（網路優先，失敗才用快取） |
| `manifest.webmanifest`、`icons/` | App 名稱與圖示（用正式 logo 檔） |
| `supabase/schema.sql` | 資料表、權限規則、照片空間；**可重複執行** |

## 兩種模式

- **示範模式**（`config.js` 留空）：資料存在瀏覽器 localStorage，打開就有範例家庭（Alex、Max、Luna、Mia），可以離線試玩。
- **Supabase 模式**（填入 URL 和 key）：資料存在 Supabase，照片存在私人的 Storage bucket。第一次打開會自動放入範例家庭；Cover 分頁的「Sample family」可以清空重來。

購物車只存在手機上。**結帳改到官網**：按「Check out on HUDDLE」會帶著購物車和家庭組成跳到 huddlesnacks.vercel.app，在官網下單。

## 跟官網串接（2026-12-08）

兩邊只用網址參數溝通，不共用帳號或資料庫。官網端的說明在 `web/README.md`。

| 方向 | 網址 | 效果 |
| --- | --- | --- |
| app → 官網 | `huddlesnacks.vercel.app/?cart=flavor-c:family:2&family=you,kid,dog` | 結帳、Reorder 用。官網購物車換成這些商品，Huddle AI 也知道家裡有誰 |
| 官網 → app | `?family=you,kid,dog,cat` | 名單裡缺哪一種就新增一位（名字先叫 Me／Kid／Dog／Cat，可以再編輯） |
| 官網 → app | `?order=HD-XXXX&bag=flavor-c:family:2` | 把官網的訂單存進 Orders，Shop 頁最上面出現「Your last bag / Reorder」 |
| app 讀商品 | `huddlesnacks.vercel.app/products.json` | 開 app 時讀官網的商品資料；讀不到（離線）才用 `app.js` 裡的備用清單 |

---

## 第一次架設

### 1. Supabase（免費方案）

1. 到 supabase.com 建立新專案（Region 選 Tokyo）。
2. 左邊 **SQL Editor** → New query → 貼上整份 `supabase/schema.sql` → **Run**。
   - 會建立 6 個資料表、權限規則，以及私人照片空間 `family-photos`。
3. 左邊 **Authentication → Sign In / Providers** → 打開 **Allow anonymous sign-ins** → Save。
   - 沒打開的話，App 會顯示「Can't reach the family」並提示這一步。
4. 左邊 **Project Settings → API Keys**，複製：
   - Project URL
   - Publishable key（`sb_publishable_` 開頭；舊專案是 anon key）
   - ⚠️ **不要**複製 secret／service_role key。

### 2. 填 `config.js`

```js
export const SUPABASE_URL = "https://你的專案.supabase.co";
export const SUPABASE_KEY = "sb_publishable_xxxxxxxx";
```

### 3. Netlify（免費方案）

1. 登入 app.netlify.com → **Add new site → Deploy manually**。
2. 把整個 `huddle-family-app` 資料夾拖進去。
3. 之後每次改版：專案 → **Deploys** → 把資料夾拖到頁面下方的上傳區。

> Netlify 免費方案每次部署會扣 credits，一個月大約 20 次。改好幾版再一次上傳比較省。

### 4. 加到手機主畫面

- iPhone：用 Safari 打開網址 → 分享 → **加入主畫面**。
- Android：Chrome 打開 → 右上角選單 → **安裝應用程式**。

---

## 每次改版的固定步驟

1. 有改 `schema.sql` → SQL Editor 整份重跑（可重複執行，不會刪資料）。
2. `sw.js` 最上面的 `VERSION` 加一號（例如 `huddle-family-v2`），手機才會拿到新檔案。
3. 整個資料夾拖到 Netlify Deploys。

## 權限怎麼保護

重要規則都放在資料庫，前端改程式也繞不過：

- 每一列資料都有 `owner`，由資料庫依登入身分自動填，前端傳別的值也會被蓋掉，之後也不能改。
- Row Level Security：只能讀寫自己的資料；不能幫別人的成員新增紀錄。
- 照片 bucket 是**私人**的，每個人只能讀寫自己 id 開頭的資料夾；App 用 7 天有效的簽名網址顯示。只接受 JPEG、每張最多 3 MB（App 上傳前會先壓縮）。
- 訂單只能新增和查看，不能修改或刪除。
- 未登入（anon）完全碰不到資料表。

以上規則在本機 Postgres 測過：別人看不到、改不了、刪不掉；照片不能放進別人的資料夾；空的量測紀錄會被擋下。

## 已知限制

- 訪客身分綁在那支手機的瀏覽器：清掉瀏覽器資料或換手機，就會變成新的空家庭。之後要跨裝置，可以加 Email 驗證碼登入，把訪客帳號升級成正式帳號。
- 商品和價格是 placeholder，跟主網站 `web/lib/products.ts` 同步；Task 3 定案後兩邊一起改。
- App 不判斷體重是否健康、不給營養建議；畫面上提醒使用者詢問獸醫或小兒科醫師。
- Supabase 免費專案一週沒人用會被暫停，回後台按 Restore 即可。
- 保險（Cover）只有「Coming soon」與通知名單，沒有任何報價。
