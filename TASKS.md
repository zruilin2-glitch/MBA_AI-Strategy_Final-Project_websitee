# 任務與進度

狀態：⬜ 未開始 ｜ 🟡 進行中 ｜ ✅ 完成 ｜ ⛔ 卡住（請寫原因）

開工前先認領（填上名字），完成後打勾並附上產出連結。

## 交接（最新一次：2026-12-08，Rex）

**已完成**：網站已上線 **https://huddlesnacks.vercel.app**（程式在 `web/`，說明看 `web/README.md`，設計系統看 `DESIGN.md`）。PR #2（雛形）、#3（文件）、#4（crew 改 family、刪說明小字、移除「·」、Huddle AI 按鈕動畫）、#6（Huddle AI 等待時顯示思考步驟、範例問題全英文、logo 標語改 FAMILY）、#7（購物車 icon、首頁縮短、cart.tsx lint 修好）、#8（03 標題改短）、#10（Huddle AI 會員模式：可切 Guest / Member，Member 會用假會員 Alex 的購買紀錄推薦；03 標題定為 Let our AI do the picking.）、#11（只用 Flash Lite）、#13（修空回覆）、#15（手機版 CTA 與禁用成分排版）都已 merge 並部署。12/8 官網和 HUDDLE Family app 串接（網址參數、`/products.json`、下單完成頁存家庭、demo 家庭統一為 Alex／Mia／Max／Luna）已 merge 並部署，用法看 `web/README.md`「跟 HUDDLE Family app 串接」；app 端的對應改動另開 PR 給馬哥 review，**還沒 merge**。網站文案規則記在 `docs/decisions.md`。

**下一步**：
1. repo 擁有者授權 Vercel GitHub App（Rex 會傳步驟），之後 Rex 在 Vercel 專案 `huddle-web` 接上 repo、Root Directory 設 `web`。在那之前，`main` 更新後要由 Rex 手動跑 `cd web && vercel deploy --prod`。
2. 組員補看 PR #2（先 merge 了），有問題開新 PR。
3. logo 標語已改成「FOR THE WHOLE FAMILY」（`brand/logo/` 全部重出，舊檔已覆蓋），組員手上如果有舊的 crew 版 logo 請刪掉、重新從 repo 拿。網站上的 logo 圖案只有一處不是官方色：暫代包裝（`web/components/Bag.tsx`）sage 和 biscuit 兩款淺色袋上的圖案用松綠 `#1E3B27`，官方只有綠 `#2F5D3A` 和燕麥白。12/8 決定先不動，等 Task 4 正式包裝出來時一併處理（聊天頭像用的是官方綠，沒問題）。
4. AI 模型已改成只用 Flash Lite（3.5 → 3.1），回覆約 1–2 秒。demo 前在正式站多問幾次確認沒有變慢；如果推薦品質不夠，再考慮把 3.6 Flash 加回 `web/lib/assistant.ts` 的 `MODEL_CHAIN` 最後面。
   - **已修（12/8）**：空回覆的原因是 thinking 偶爾想到約 575 tokens，把 600 的輸出上限吃光（`finishReason: MAX_TOKENS`）。已改成 `thinkingLevel: "minimal"`、上限 1200，實測 26 發全部正常、0.7–1.8 秒。
   - **demo 風險**：Gemini 免費額度是每個模型每分鐘 15 次。demo 時如果全班同時打，超過的會 429，先退到 3.1，再退到離線回覆（不會壞，只是回答變罐頭）。要避免就在 AI Studio 綁帳單升級，或 demo 時請大家輪流問。
5. Task 3 定案後改 `web/lib/products.ts`；Task 4 包裝出來後換掉 `web/components/Bag.tsx`。
6. 12/14 demo 結束後撤銷 Gemini API key。

## 產品組

| 任務 | 負責 | 期限 | 狀態 |
| --- | --- | --- | --- |
| 公司名稱 5 案 + 撞名初查 | Rex | 12/5 | ✅ |
| Logo 5 案 + 投票圖 | Rex | 12/5 | ✅ |
| LINE 群組投票、定案（HUDDLE） | Rex | 12/6 | ✅ |
| Logo 正式版（單色、反白、橫式、favicon、文字轉外框） | Rex | 12/6 | ✅ |
| 品牌指南海報 + tokens.css | Rex | 12/6 | ✅ |
| USPTO 商標再查一次 | | 12/7 | ⬜ |
| 決定網站技術與部署（見 decisions.md） | Rex | 12/7 | ✅ |
| 網站資訊架構與 wireframe | Rex | 12/8 | ✅ |
| 網站實作（雛形已上線 huddlesnacks.vercel.app，待換上 Task 3／4 內容） | Rex | 12/11 | 🟡 |
| 請 repo 擁有者授權 Vercel GitHub App | zruilin2 | 12/7 | ⬜ |
| 產品：形式、名稱、口味、配方（Task 3） | | 12/9 | ⬜ |
| 包裝設計（Task 4） | | 12/10 | ⬜ |

## 行銷組

| 任務 | 負責 | 期限 | 狀態 |
| --- | --- | --- | --- |
| 客群描述（Task 4） | | 12/8 | ⬜ |
| 美國首發城市（Task 5） | | 12/9 | ⬜ |
| 文案、通路、廣告、mood board | | 12/10 | ⬜ |
| 廣告短歌（Udio 等） | | 12/11 | ⬜ |

## 數據組

| 任務 | 負責 | 期限 | 狀態 |
| --- | --- | --- | --- |
| 零食資料 EDA + 視覺化（Task 2） | | 12/8 | ⬜ |
| 機會結論（要能支撐健康、人寵共食的定位） | | 12/9 | ⬜ |

## 整合

| 任務 | 負責 | 期限 | 狀態 |
| --- | --- | --- | --- |
| 設計文件與執行摘要（Task 6） | | 12/11 | ⬜ |
| 投資人簡報 | | 12/12 | ⬜ |
| 彩排 | 全組 | 12/13 | ⬜ |
