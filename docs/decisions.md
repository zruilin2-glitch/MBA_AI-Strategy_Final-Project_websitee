# 決策紀錄

新的寫在最上面。格式：日期｜決策｜理由｜誰決定。被推翻的決策不要刪，加一行「→ 已被 YYYY-MM-DD 取代」。

| 日期 | 決策 | 理由 | 決定者 |
| --- | --- | --- | --- |
| 2026-12-10 | 官網換上產品組的 4 款口味與產品照（Roasted Chicken、Savory Beef、Catnip Crunch、Wild Salmon，加 Variety Pack 4 包 $30、Family Box），網址改成口味名（`/shop/roasted-chicken` 等），Variety Pack 規格 id 改 `four`；成分和「誰能吃」照包裝背面原文；app 這次不換圖 | 產品圖到位，demo 用真名字和真照片；兩邊遇到不認得的 slug 都會略過，舊測試訂單只是不出現 Reorder，不會壞；`color` 只能用原本 5 個值，因為 app 用它畫包裝 | Rex |
| 2026-12-08 | 官網和 HUDDLE Family app 用網址參數串接：`?cart=slug:variant[:qty]` 會取代官網購物車並打開、`?family=you,kid,dog,cat` 會讓 AI 不再問家裡有誰；AI 推薦時順便記下家庭組成，下單完成頁可以勾選後按「Open HUDDLE Family」帶到 app（https://mba-huddle-family.netlify.app/）；官網提供 `/products.json` 給 app 讀，商品只在 `web/lib/products.ts` 維護一份；demo 家庭統一為 Alex、Mia（6 歲）、Max（Lab mix）、Luna（貓），舊的 Buddy 取消 | 定位從單純電商改成平台：零食獲客、app 留存、Cover 擴張；先用最輕的方式串，不用共用帳號或資料庫，12/14 前做得完、demo 不容易壞 | Rex |
| 2026-12-07 | AI 模型只用 Flash Lite：gemini-3.5-flash-lite → 3.1-flash-lite（各 10 秒逾時），全失敗才用離線回覆 | 任務只是從 5 個商品裡挑，小模型就夠；實測回覆從 8–17 秒降到約 1–2 秒，台上不用乾等 | Rex |
| 2026-12-07 | Huddle AI 加 Guest / Member 切換（家庭成員 → 已被 2026-12-08 統一 demo 家庭取代）：Member 是虛構 demo 會員 Alex（女兒 Mia 6 歲、黃金獵犬 Buddy，3 筆過去訂單，資料在 `web/lib/member.ts`），AI 會用購買紀錄推薦補貨或新口味；03 標題改成 Let our AI do the picking. | 對應老師提到 Walmart agent 會看歷史資料，台上可以先用訪客、再切會員做對比；資料只放 server 端、明確是假資料 | Rex |
| 2026-12-07 | 首頁縮短：「Never in the bag」拿掉 Alcohol（網站列 7 項，完整禁用清單仍以 `docs/brief.md` 為準）；結尾標題改一到兩行；導覽列購物車 icon 從袋子改成購物車 | 首頁滑起來太長；Alcohol 零食本來就不會加，資訊量最低；袋子 icon 看起來像垃圾桶 | Rex |
| 2026-12-07 | logo 標語改成「FOR THE WHOLE FAMILY」，所有含標語的 logo（SVG/PNG）、品牌指南海報、文件裡的標語一起換掉，舊的 crew 版直接覆蓋不保留；Huddle AI 等待時顯示思考步驟（Reading your message... 等），範例問題全改英文 | 跟網站的 family 文案統一；Gemini 回覆要 8–17 秒，乾等太久；網站對外一律英文 | Rex |
| 2026-12-07 | 網站文案把 crew 改成 family（Crew bag → Family bag、Crew Box → Family Box，網址 `/shop/family-box`）；logo 內建的標語「FOR THE WHOLE CREW」暫時不動（→ 已被 2026-12-07 logo 標語改 family 取代） | family 比 crew 更有親切感；logo 標語要不要改另外討論 | Rex |
| 2026-12-07 | 網站英文文案規則：不用「·」，改用 / 或 \|；少用冒號、分號，改用 which 子句；刪掉沒有資訊量的說明小字 | 這些是一眼就看得出來的 AI 設計特徵 | Rex |
| 2026-12-07 | 網站雛形（PR #2）直接 merge 進 `main`，正式網址定為 huddlesnacks.vercel.app（huddle.vercel.app 已被別人使用） | 讓組員可以直接 clone、在正式版上繼續改；組員 review 改成 merge 後再補 | Rex |
| 2026-12-06 | 網站做成可完整點過的電商 demo（首頁、列表、商品頁、購物車、假結帳、下單完成），AI 導購會推薦並附加入購物車按鈕，由使用者按下才加入 | 台上能現場示範 AI agent 購物，這是老師最在意的點 | Rex |
| 2026-12-06 | 網站技術：Next.js + Tailwind，程式碼放 `web/`，部署 Vercel；先用 CLI 部署，組員授權 GitHub App 後改為自動部署（PR → preview、`main` → 正式） | Rex 最熟、key 可藏在 server route、測試與正式環境自然分開 | Rex |
| 2026-12-06 | 網站文案全英文；AI 客服用客人使用的語言回覆 | 市場在美國，但台上可用中文 demo | Rex |
| 2026-12-06 | 商品先用中性 placeholder（Flavor A/B/C、Variety Pack、Crew Box），價格為假整數並標示 Demo pricing；包裝用品牌色 SVG placeholder；不放顧客評論（→ 商品與包裝已被 2026-12-10 取代） | Task 3、4 未定，不捏造內容；之後只要改 `web/lib/products.ts` | Rex |
| 2026-12-06 | AI 模型 fallback：gemini-3.8-flash → 3.6-flash → 3.5-flash-lite → 3.1-flash-lite，用 Rex 的 key（未綁卡，demo 後撤銷）（→ 已被 2026-12-07 只用 Flash Lite 取代） | 3.8 Flash 實測常高負載，需逐層退 | Rex |
| 2026-12-06 | 視覺：編號段落 + 克制的 CSS 動畫，招牌動畫是 hero 的四顆指墊圍成掌印；不用 GSAP | 參考 Rex 個人網站與 hiphotoface，避免 AI 味的大邊界與過度動畫 | Rex |
| 2026-12-06 | 品牌定案為 HUDDLE，並確定色票與字體（見 brand.md） | 組內投票結果 | 全組投票 |
| 2026-12-05 | 拿掉中文副名，公司名稱與 logo 只用英文 | 中文副標放在 logo 上太突兀；市場在美國 | Rex |
| 2026-12-05 | 公司名稱採英文主名＋中文副名，先提 5 案投票 → 已被同日「只用英文」取代 | 市場在美國，但組內和簡報要好溝通 | Rex |
| 2026-12-05 | 市場設定為美國 | 對得上課程資料與 Task 5 的城市試賣 | 小組初步討論 |
| 2026-12-05 | 主客群：20–40 歲男性，有貓狗或小孩（兩者都有更好） | 男性偏好 all-in-one 產品 | 小組初步討論 |
| 2026-12-05 | 品牌主色以綠色或棕色為基底 | 傳達健康、天然 | Rex |
| 2026-12-08 | Gemini 改用 minimal thinking、輸出上限 600 → 1200 | low thinking 偶爾吃光 600 tokens 造成空回覆，正式站因此退到離線回覆、等 12.8 秒 | Rex |

## 待決策

