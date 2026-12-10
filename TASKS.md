# 任務與進度

狀態：⬜ 未開始 ｜ 🟡 進行中 ｜ ✅ 完成 ｜ ⛔ 卡住（請寫原因）

開工前先認領（填上名字），完成後打勾並附上產出連結。

## 交接（最新一次：2026-12-10，Rex）

**已完成**：網站已上線 **https://huddlesnacks.vercel.app**（程式在 `web/`，說明看 `web/README.md`，設計系統看 `DESIGN.md`）。PR #2–#15 的網站雛形、文案、Huddle AI（會員模式、只用 Flash Lite、修空回覆）都已 merge 並部署。官網和 HUDDLE Family app 串接（官網 #16、#18，app #17）都已 merge 並上線，用法看 `web/README.md`「跟 HUDDLE Family app 串接」。12/10 換上產品組的 4 款口味和產品照（照片在 `web/public/products/`，原檔在產品組 Drive「產品圖」資料夾），商品網址改成口味名，見 `docs/decisions.md`。網站文案規則也記在 `docs/decisions.md`。

**下一步**：
1. 組員補看已 merge 的 PR，有問題開新 PR。部署方式：`main` 更新後由 Rex 手動跑 `cd web && vercel deploy --prod`（不做 Vercel GitHub App 授權）。
2. 價格還是 demo 價（雞/鮭 $8/$14、牛/貓 $9/$16、Variety $30、Box $48），產品組有定價再改 `web/lib/products.ts`。
3. HUDDLE Family app 的商品卡還是自己畫的包裝（會讀官網新的商品名稱和價格，但沒有照片）。要換照片的話，app 讀 `/products.json` 裡每個商品的 `photos[0].src`（前面加官網網址）即可，請馬哥決定。
4. **demo 風險**：Gemini 免費額度是每個模型每分鐘 15 次。全班同時打會 429，先退到 3.1，再退到離線回覆（不會壞，只是回答變罐頭）。要避免就在 AI Studio 綁帳單，或 demo 時請大家輪流問。
5. 12/14 demo 結束後撤銷 Gemini API key。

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
| 網站實作（huddlesnacks.vercel.app，已換上 4 款口味與產品照） | Rex | 12/11 | ✅ |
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
