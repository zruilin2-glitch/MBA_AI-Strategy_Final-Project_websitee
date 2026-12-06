# GenAI 使用紀錄（Prompt Log）

這門課評的是「怎麼用 GenAI 做出一家公司」，所以這份紀錄就是簡報的素材。**只要 AI 產出的東西有被採用，就記一筆**，沒採用但有學到東西的也可以記。

## 格式

```
### YYYY-MM-DD｜Task N｜主題
- 工具：ChatGPT / Gemini / Claude / DALL-E / Udio …
- 誰：
- Prompt（重點即可，太長就貼連結）：
- 產出：
- 採用了什麼、改了什麼：
```

---

### 2026-12-05｜Task 1｜公司名稱與 logo 提案
- 工具：Claude（Claude Code）
- 誰：Rex
- Prompt 重點：說明定位（美國、20–40 歲男性、人寵小孩共食、健康輕調味、綠／棕色系），請它提出 3–5 個英文名＋中文副名，先用網路搜尋排除撞名，再把每個名字做成 logo。
- 產出：7 個名字，排除 2 個撞名的，剩 5 個；每個名字各做一個 SVG 向量 logo，再整理成一張投票圖。
- 採用：12/6 投票選出 **Huddle**。
- 備註：這批 logo 是 AI 直接寫向量程式碼畫的，不是圖像生成模型生的，所以字不會拼錯，也可以直接放進網站。講義 Task 1 示範的是 DALL-E，簡報時可以拿兩種方法來比較。

### 2026-12-06｜Task 1｜Logo 正式版與品牌指南
- 工具：Claude（Claude Code）
- 誰：Rex
- Prompt 重點：Huddle 定案後，請它產出正式圖檔，以及給組員用的色號指南海報；格式參考另一位組員做的「小口時光 Little Bite」品牌色說明圖。
- 產出：文字轉外框的 logo 全套（直式、反白、橫式、單色、圖示、favicon）；6 色色票並計算 WCAG 對比度；一頁式指南海報（含 AI 生圖提示詞）；網站用的 `tokens.css`。
- 採用：全部。

### 2026-12-06｜網站｜電商雛形與 AI 導購
- 工具：Claude（Claude Code）＋ Gemini API（網站內的 AI 客服）
- 誰：Rex
- Prompt 重點：參考 Rex 個人網站（版面寬度、動畫曲線）和 hiphotoface.com（編號段落、輪播），並研究 Magic Spoon、Olipop 等 DTC 電商的模組（公告條、訂閱折扣、組合包）。先用 11 個問題釐清需求（網站角色、商品內容、技術、AI 能做什麼、語言、圖片、頁面、價格、部署、動畫），再動手做。
- 產出：Next.js 電商 demo，內建 Gemini function calling 導購：客人說家裡有誰 → AI 推薦口味 → 一鍵加入購物車。
- 採用：全部（雛形）。商品與價格為 placeholder，待 Task 3 定案。
- 備註：簡報可講「AI 幫忙挑、人按最後一步」的 agentic commerce 設計，以及模型 fallback（主模型高負載時自動換備援）。
