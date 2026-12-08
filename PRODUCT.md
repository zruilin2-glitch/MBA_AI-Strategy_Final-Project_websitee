# Product

<!-- impeccable:product-schema 1 -->

> 來源：2026-12-06 Rex 與 Claude 的需求訪談（grilling），細節見 `docs/decisions.md`。

## Platform

web

## Stack

Next.js（App Router）+ Tailwind，程式碼在 `web/`，部署在 Vercel。AI 客服走 server route `/api/chat`，用 Gemini API。

## Users

- **購物者（設定）**：20–40 歲美國男性，家裡有狗、貓或小孩。想要一包全家都能吃的零食，不想買三種。
- **實際觀眾**：12/14 課堂 pitch 的老師與同學（扮演投資人）。他們要在幾分鐘內看懂「AI agent 怎麼幫人買東西」。

## Product Purpose

HUDDLE 是平台，不只是電商：官網負責賣零食（獲客），HUDDLE Family app（另一個 repo 資料夾 `family/`，馬哥負責）負責記錄家庭成員與健康紀錄、提醒補貨（留存），之後延伸到 Cover 保險（擴張，目前只是願景）。兩邊用網址參數互相帶家庭組成和購物車，見 `docs/decisions.md` 2026-12-08。

官網是 HUDDLE 的電商 demo：首頁 → 商品列表 → 商品頁 → 購物車 → 假結帳 → 下單完成，可以完整點過一輪。右下角的 AI 客服問清楚家裡有誰之後推薦口味，使用者按下按鈕才加入購物車。成功的標準：台上能現場走完「跟 AI 聊天 → 拿到推薦 → 加入購物車 → 下單」。

## Positioning

一包零食，人、小孩、狗、貓都能吃（all-in-one）。由 AI 依家庭成員推薦口味。家庭資料留在 HUDDLE Family，讓下一次購買更快。

## Capabilities and Constraints

- 網站文案全英文；AI 客服用客人使用的語言回覆。
- 商品為中性 placeholder（Flavor A/B/C 等 5 款商品、8 個 SKU），價格是好讀的假整數，標示「Demo pricing」。
- 結帳不收錢，標示 Demo only。不做顧客評論、會員登入、門市地圖。
- AI 不給任何營養、份量或醫療建議，一律請對方詢問獸醫或小兒科醫師。
- 產品配方、包裝（Task 3、4）尚未定案。

## Brand Commitments

`docs/brand.md`、`brand/tokens.css`、`brand/huddle-brand-guide.png`：HUDDLE / For the whole family；六色色票（Huddle Green、Pine、Toast、Oat、Sage、Biscuit）；Barlow Condensed（全大寫標題）+ Nunito Sans。個性：像兄弟一樣輕鬆，有運動感，溫暖但不幼稚，講健康但不說教。Logo 不變形、不換色、不重打字。

## Evidence on Hand

只有品牌資產（`brand/logo/`）。**沒有**商品照、包裝、評論、營養數據、真實價格：這些不能捏造。

## Product Principles

1. 共食安全優先：禁用成分（洋蔥、大蒜、葡萄／葡萄乾、木糖醇、巧克力／可可、咖啡因、夏威夷豆、酒精）不出現在任何商品或文案中。
2. Agent 幫忙挑，人按最後一步。
3. 不捏造：沒有的數據寫「Coming soon」，不寫假數字。

## Accessibility & Inclusion

WCAG AA 對比；尊重 `prefers-reduced-motion`；全站可用鍵盤操作。
