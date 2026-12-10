# HUDDLE 網站（web/）

Next.js 16（App Router）+ Tailwind 4 的電商 demo。可以完整走一輪：首頁 → `/shop` → 商品頁 → 購物車 → `/checkout`（不收錢）→ `/order-confirmed`。右下角是 Gemini AI 導購。

## 本機開發

```bash
cd web
npm install
npm run dev
```

AI 客服需要 `web/.env.local`（**不要 commit**，已在 `.gitignore`）：

```
GEMINI_API_KEY=你的 key
```

沒有 key 時，AI 會自動改用寫死的離線示範回覆，網站其他功能不受影響。

## 要改內容去哪裡

| 想改什麼 | 檔案 |
| --- | --- |
| 商品名稱、口味、價格、適合誰 | `lib/products.ts`（**唯一來源**，AI 的商品清單也是讀這裡） |
| AI 的個性、規則、模型順序 | `lib/assistant.ts` |
| 首頁文案 | `app/page.tsx` |
| 顏色、字體、動畫 | `app/globals.css`（顏色要跟 `brand/tokens.css` 一致，不要自己加色） |
| 商品照片 | `public/products/<slug>/`（webp，從產品組 Drive 資料夾壓縮；`products.ts` 的 `photos` 第一張是卡片和縮圖） |
| Logo | `public/brand/`（從 `brand/logo/` 複製過來；Vercel 只上傳 `web/`，所以要放一份在這裡） |

## AI 導購怎麼運作

- 前端 `components/ChatWidget.tsx` 把對話送到 `app/api/chat/route.ts`，key 只存在 server 端。
- Gemini 用 function calling（`recommend_products`）回傳推薦商品，前端顯示成卡片並附上「Add to cart」，**使用者按了才加入購物車**。
- Fallback 順序：`gemini-3.5-flash-lite`（10 秒逾時）→ `3.1-flash-lite`（10 秒），全部失敗則改用離線回覆。
- 2026-12-07 實測：只用 Flash Lite 後一次對話約 0.6–1.9 秒（之前用 3.8 / 3.6 Flash 要 8–17 秒，且 3.8 常回 503）。
- thinking 設 `minimal`、`maxOutputTokens` 1200。用 `low` 加 600 上限時，約一成請求會把額度全花在 thinking，回傳空內容。
- 免費額度每個模型每分鐘 15 次，超過回 429 並往下 fallback。

## 跟 HUDDLE Family app 串接

app 網址寫在 `lib/family.ts` 的 `FAMILY_APP_URL`。兩邊只用網址參數溝通，不共用帳號或資料庫：

| 方向 | 網址 | 效果 |
| --- | --- | --- |
| app → 官網 | `/?cart=roasted-chicken:family:2,wild-salmon:snack` | 取代購物車內容並打開購物車（`slug:variant[:數量]`） |
| app → 官網 | `/?family=you,kid,dog,cat` | 存在瀏覽器，AI 打招呼時就知道家裡有誰、不再問 |
| 官網 → app | `FAMILY_APP_URL?family=you,kid,dog&order=HD-XXXX&bag=roasted-chicken:family:2` | 下單完成頁勾選家庭成員後按「Open HUDDLE Family」；app 會存下這筆訂單，Shop 頁可以 Reorder |
| app 讀商品 | `/products.json` | 從 `lib/products.ts` 產生，允許跨網域讀取 |

參數讀完就從網址列拿掉，重新整理不會重複套用。AI 推薦時會一併回傳 `household`，存起來給下單完成頁預先勾選。

## 部署

- **正式網址：https://huddlesnacks.vercel.app**（Vercel 專案 `huddle-web`，在 Rex 的帳號下）

- Vercel 專案的 Root Directory 設為 `web`，環境變數 `GEMINI_API_KEY` 設在 Vercel 後台。
- `main` 對應正式網址；PR 用 preview 網址測試。
- 目前 Vercel 還沒接 GitHub，所以要由 Rex 在 `main` 上手動跑 `cd web && vercel deploy --prod`。repo 擁有者授權 Vercel GitHub App 後就會改成自動部署（記得把 Root Directory 設成 `web`）。
