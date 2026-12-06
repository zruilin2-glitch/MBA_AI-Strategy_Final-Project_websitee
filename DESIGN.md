---
name: HUDDLE
description: For the whole family. 一包零食，你、小孩、狗、貓一起吃的 demo storefront。
colors:
  huddle-green: "#2F5D3A"
  pine: "#1E3B27"
  toast: "#9A6E42"
  oat: "#F4EFE3"
  sage: "#A8BC9C"
  biscuit: "#E3C79A"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 7.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.01em"
  numeral:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "72px"
    fontWeight: 700
    lineHeight: 0.92
  body-lead:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  thumb: "12px"
  control: "16px"
  bubble: "24px"
  card: "28px"
  field: "32px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "40px"
  container-max: "1520px"
  card-gap: "20px"
  head-to-content: "48px"
  section-y: "96px"
  section-y-feature: "112px"
components:
  button-primary:
    backgroundColor: "{colors.huddle-green}"
    textColor: "{colors.oat}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.oat}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.huddle-green}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-secondary-hover:
    backgroundColor: "{colors.huddle-green}"
    textColor: "{colors.oat}"
  button-on-green:
    backgroundColor: "{colors.biscuit}"
    textColor: "{colors.pine}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  button-on-green-hover:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.pine}"
  button-icon:
    backgroundColor: "{colors.huddle-green}"
    textColor: "{colors.oat}"
    rounded: "{rounded.pill}"
    size: "40px"
  chip-crew:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.pine}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  chip-filter:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.pine}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  chip-filter-active:
    backgroundColor: "{colors.huddle-green}"
    textColor: "{colors.oat}"
  input-field:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.pine}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 16px"
  product-tile:
    backgroundColor: "{colors.sage}"
    rounded: "{rounded.card}"
  cart-drawer:
    backgroundColor: "{colors.oat}"
    width: "440px"
  chat-panel:
    backgroundColor: "{colors.oat}"
    rounded: "{rounded.card}"
    width: "400px"
  chat-launcher:
    backgroundColor: "{colors.huddle-green}"
    textColor: "{colors.oat}"
    rounded: "{rounded.pill}"
    height: "56px"
  nav-bar:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.pine}"
    height: "72px"
---

# Design System: HUDDLE

## Overview

**Creative North Star: "The Huddle"**

整個介面就是一場 huddle：所有東西都往同一包零食收攏。Oat 燕麥白是場邊，Huddle Green 是球場，而且綠色出現時就整塊佔掉一個 section 或一個大面板，像草皮，不是細線點綴。標題用 Barlow Condensed，放很大、全大寫，像球衣號碼和記分板；內文是 Nunito Sans，圓潤、好讀、不說教。

密度是 editorial 的：section 之間留很大的呼吸（96–112px），標題吃掉版面寬度，內容少而大。動畫克制，只有兩個招牌時刻：hero 的四顆指墊從四角飛進來圍成掌印，以及加入購物車時的 morph 和數字 bump。其他互動都在 160–320ms 內收工。商品沒有照片，用品牌色畫的扁平零食袋加上球衣號碼代替；logo 的掌印幾何是整個系統唯一的圖形母體，只能照抄，不能重畫。

這個 world 拒絕 DTC 的預設套路：生活照 hero 加三張 benefit icon 卡片。

**Key Characteristics:**
- Oat 底、Green/Pine 整塊色域、Toast 只給大數字和價格、Biscuit 只在綠底上當重點。
- Barlow Condensed 700 全大寫、line-height 0.92，尺寸用 clamp 隨 viewport 放大。
- 所有按鈕都是 full pill，icon-only 按鈕是正圓。
- 大面板圓角 28–32px，跟 logo 的柔軟度一致。
- 平面為主，陰影只給浮在頁面上的層（drawer、chat），而且一律帶 Pine 色調。
- 品牌 logo 的 symbol 幾何直接複製使用，hero 動畫的最後一格就是 logo 本身。

## Colors

六色品牌色票直接來自 `brand/tokens.css`，網站不新增任何品牌色；比例大約是 60% Oat、25% Green、10% Toast、5% 輔助色。

### Primary
- **Huddle Green 球場綠**：主色。Primary pill 按鈕、所有 display 標題、整塊 hero 與 Ask Huddle AI section 的底色、active filter、chat header、勾選中的選項邊框、focus outline。
- **Toast 烤餅棕**：副色。只用在大尺寸的 display 數字（section 編號、subscribe 步驟的 1/2/3）、hero 標題裡的強調字（crew.）、價格，以及 never-in-the-bag 清單的刪除線（5px）。

### Secondary
- **Biscuit 餅乾黃**：綠底或 Pine 底上的唯一強調色。綠底上的 CTA pill、綠底 section 的編號、hero 的虛線圓圈與標籤、cart 數量徽章、`::selection` 底色；在 Oat 上只以 55% 的淡色塊出現（subscribe 面板、checkout demo 提示）。
- **Sage 鼠尾草**：輔助色。Crew chip 的底（45%）、商品 tile 的底（35%）、已加入購物車的確認狀態（實心 Sage + Pine 字）、CrewGlyph 未亮起的指墊（45%）。

### Neutral
- **Oat 燕麥白**：全站背景、drawer 與 chat 面板底、綠底上的文字色。
- **Pine 深松綠**：內文文字、announcement bar、footer、結尾 CTA 面板、modal 遮罩（40%）、所有陰影的色調。分隔線用 Pine 10–15%，表單邊框用 Pine 15%。
- **White（非品牌色，只當表面）**：輸入框、chat 訊息泡泡與推薦卡用實心白；cart 列表項與 checkout 摘要用白 60%，在 Oat 上做出一層紙感。不得作為文字或色塊使用。

### Named Rules
**The Turf Rule.** Green 和 Pine 要嘛整塊佔掉一個 section 或大面板（hero 圖區、Ask section、結尾 CTA、footer），要嘛是實心的按鈕；不拿來做細邊框裝飾或漸層。

**The Scoreboard Rule.** Toast 是記分板的顏色：只給 display 數字、價格和一個強調字。放在 Oat 上時只用於 24px 以上的字（對比 3.9，品牌規範）。

**The Biscuit-on-Green Rule.** 在 Green/Pine 底上，強調色只用 Biscuit，focus outline 也跟著切成 Biscuit（`.on-green` 範圍）。

**The 70% Floor Rule.** 24px 以下的 Pine 文字放在 Oat 上，透明度最低 70%（約 4.6:1，剛好過 WCAG AA）。內文用 80%，次要說明用 70–75%。

## Typography

**Display Font:** Barlow Condensed 700（fallback Arial Narrow）
**Body Font:** Nunito Sans 400 / 700（fallback system-ui）

**Character:** 窄而高的 Barlow Condensed 全大寫，讀起來像球衣背號和記分板，負責音量；Nunito Sans 圓潤溫和，負責像朋友一樣講話。兩者對比強，中間不需要第三種字。

### Hierarchy
- **Display**（700，clamp(3.5rem, 8vw, 7.5rem)，0.92）：每頁一個 h1。首頁 hero「One bag. The whole crew.」；其他頁面 h1 用同一個 grammar 但縮一級（shop、商品頁 clamp(3.25rem, 6–7vw, 5.5–6.5rem)，下單完成 clamp(3.25rem, 8vw, 7rem)，結尾 CTA clamp(3rem, 7vw, 6.5rem)）。
- **Headline**（700，clamp(2.75rem, 6vw, 5.5rem)，0.92）：首頁的 section 標題，旁邊右下對齊一句 17px 副標（最寬約 24rem）。
- **Title**（700，28–36px，0.92）：商品卡名稱（28px）、drawer 和摘要標題（30px）、crew 成員名（36px）、「Rest of the lineup」（48px）。
- **Numeral**（700，72px）：Toast 色的步驟數字；section 編號是 headline 的 0.45em，對齊頂端。
- **Body**（400，16px；lead 18–20px）：段落寬度 32–65ch，lead 文字限制在 34–60ch。
- **Label**（700，13–15px）：按鈕、導覽、表單 label、chip。用粗體區分，不加字距、不轉大寫。

`.display` 一律 `text-transform: uppercase; text-wrap: balance;`。數字與價格加 `tabular-nums`。

### Named Rules
**The Jersey Rule.** 只有 Barlow Condensed 會轉大寫，而且只在 display 尺寸（20px 以上）。Nunito Sans 永遠保持原本的大小寫；不做小字加寬字距的全大寫標籤。

**The Pinned Numbers Rule.** 首頁 section 標題前的 01–06 編號是使用者在 2026-12-06 訪談中指定的（hiphotoface 風格），所以保留。編號放在 h2 裡面，是標題的一部分（0.45em、Toast，綠底上改 Biscuit），不是標題上方另起一行的小標。其他頁面不自動沿用。

## Layout

- **Container：**`.wrap` 最寬 1520px，置中；左右 gutter 20px（mobile）、32px（≥768px）、40px（≥1024px）。需要出血的橫向軌道（lineup carousel、shop 的 sticky filter bar）用相同數值的負 margin 抵銷 gutter。
- **Grid：**桌機用 12 欄。Hero 6/6；Ask section 6 + 5（從第 8 欄起）；FAQ 4/8；商品頁與 checkout 7/5；subscribe 面板 5/7。
- **Section 節奏：**一般 section 上下 64px → 96px（md）；重點 section（Ask、Promise）80px → 112px。標題到內容 48px。卡片 gap 20px，商品格線垂直 gap 48px。
- **商品格線：**1 → 2（sm）→ 3（lg）→ 4（xl）欄；首頁 lineup 是 snap carousel，每張卡寬 78% / 46% / (100% − 60px) / 3.4，故意露出下一張的邊。
- **Sticky：**主導覽 sticky 在頂端（64px / 72px 高），捲動後變成 Oat 95% + backdrop blur + 1px Pine 10% 底線。商品圖與 checkout 摘要在 lg 以上 sticky 在 top 96px。
- **Breakpoints：**Tailwind 預設 640 / 768 / 1024 / 1280。

## Elevation & Depth

整體是平的：深度靠色域（Oat 上放 Green 面板、Oat 上放白 60% 的紙片）來表現，不靠陰影。陰影只出現在真正浮在頁面上的層，而且一律用 Pine（rgb 30 59 39）上色，從來不用中性黑。

### Shadow Vocabulary
- **Drawer edge**（`box-shadow: -12px 0 40px rgb(30 59 39 / 0.18)`）：cart drawer 打開時才出現，關上時同步拿掉。
- **Floating launcher**（`box-shadow: 0 10px 30px rgb(30 59 39 / 0.35)`）：右下角的 Ask Huddle AI 按鈕。
- **Floating panel**（`box-shadow: 0 20px 60px rgb(30 59 39 / 0.3)`，加 1px Pine 10% ring）：chat 面板。
- **Lifted card**（`box-shadow: 0 2px 10px rgb(30 59 39 / 0.08)`）：chat 裡的推薦商品卡。
- **Header hairline**（`box-shadow: 0 1px 0 rgb(30 59 39 / 0.1)`）：導覽列捲動後的底線。

### Named Rules
**The Flat Turf Rule.** 頁面內的東西靜止時都是平的；只有 drawer、chat、launcher 這類浮動層有陰影，而且陰影是 Pine 色調的柔和擴散，不用硬邊位移陰影。

## Shapes

形狀語言來自 logo：圓形的指墊和柔軟的掌心。

- **Pill（9999px）**：所有文字按鈕、chip、filter、sort select、進度條、數量徽章。Icon-only 按鈕是正圓（40–44px）。
- **Field（32px）**：整塊的大面板：hero 綠色圖區、subscribe 面板、結尾 CTA 面板、商品頁大圖。
- **Card（28px）**：商品 tile、chat 面板、Ask section 的對話範例、checkout 摘要。
- **Bubble（24px）**：對話泡泡、cart 列表項、空購物車框；泡泡靠說話者那側的下角收成 8px，做出尾巴。
- **Control（16px）**：輸入框、尺寸與購買方式選項、demo 提示條、推薦卡。
- **Thumb（12px）**：小縮圖框。

方向契約寫的是 20–28px，實際做出來的大面板用了 32px；以 build 為準。分隔線一律是 1px Pine 10–15% 的直線；Crew 區塊的頂端用 2px Green 實線當「起跑線」。

**The Exact Paw Rule.** 掌印 symbol 一律直接複製 `brand/logo/huddle-symbol.svg` 的路徑（viewBox 71 34 250 250），不重畫、不變形、不改比例；只能用品牌色填色。動畫只能動進場，最後一格必須跟 logo 完全一樣。導覽列與 footer 用 `brand/logo/` 的正式 SVG 檔。

## Components

### Buttons
全部是 pill，按下去會縮一點，像被捏了一下。
- **Shape：**full pill（9999px）；icon-only 為 40–44px 正圓。
- **Primary：**Green 底、Oat 字、700 粗體，padding 16px 28px；hover 變 Pine。行內帶一個 18px 的箭頭 icon。
- **Secondary：**2px Green 邊框、Green 字、透明底，padding 14px 28px（扣掉邊框後跟 primary 同高）；hover 填滿 Green、字變 Oat。
- **On green：**Biscuit 底、Pine 字，hover 變 Oat；綠底上的 secondary 用 2px Oat 60% 邊框。
- **Press：**`.press` 所有可按的元素都有 `active: scale(0.97)`，160ms ease-out；顏色轉換 200ms。
- **Disabled：**opacity 30–60%，不改顏色。
- **Focus：**2px Green outline、offset 3px；綠底區域改 Biscuit。

### Chips
- **Crew chip：**Sage 45% 底、Pine 字、12px 700，pill；綠底上改 Oat 15% 底、Oat 字。標示「誰可以一起吃」。
- **Filter chip：**Pine 5% 底，hover 10%；選中時實心 Green + Oat 字，帶 `aria-pressed`。
- **Starter chip（chat）：**1px Green 40% 邊框、Green 字，hover 填滿 Green。

### Cards / Containers
- **Product card：**上半是 4:5 的色塊 tile（28px 圓角，用商品自己的品牌色調淡：Sage 35% / Biscuit 45% / Toast 20% / Green 15% / Pine 12%），中間放 72% 高的 Bag；左上角 Oat pill 標尺寸。下半沒有底色：28px display 名稱（Green）、價格、15px tagline、crew chips，右下角 40px 圓形加入按鈕。Hover 時 bag 往上 8px、轉 −2°，500ms ease-out。加入後按鈕變 Sage + 勾勾 1.6 秒。
- **Raised list item：**白 60% 底、24px 圓角、12px padding（cart），或 28px 圓角、24px padding（checkout 摘要）。
- **Empty state：**2px Pine 15% 虛線框、24px 圓角，display 標題「Empty bench.」加一顆 primary pill。

### Inputs / Fields
- **Text input：**48px 高、白底、2px Pine 15% 邊框、16px 圓角；focus 時邊框變 Green。Label 在上方，14px 700。
- **Option card（radio）：**2px 邊框、16px 圓角；選中時 Green 邊框 + Green 5% 底，未選 Pine 15%，hover Pine 30%。原生 radio 藏起來，focus 用 2px Green ring。
- **Chat textarea：**白底、16px 圓角、1px Pine 10% ring，focus 2px Green ring。

### Navigation
- **Announcement bar：**Pine 底、Oat 字 13px，位在導覽列上方。
- **Nav bar：**Oat 底，64px / 72px 高；左邊 horizontal logo（36 / 44px 高），連結 15px 700，hover 與目前頁面用 2px 底線（offset 6px）。右邊是 secondary pill「Ask Huddle AI」和 Green 的 cart pill，裡面有 Biscuit 圓形數量徽章，加入商品時會 bump。
- **Mobile：**連結移到導覽列下方的橫向捲動列。

### Bag placeholder
在包裝定案前取代商品照片。扁平的零食袋 SVG：鋸齒封口、袋身、置中的 logo symbol、Barlow 46px 球衣號碼、17px 加寬字距的品名、底部一條 band。五種配色組合都只用品牌色（袋身 / 墨色 / band），例如 Green 袋 + Oat 墨 + Biscuit band。

### Cart drawer
從右邊滑入，最寬 440px，Oat 底，Pine 40% 遮罩淡入（300ms）。滑動用 drawer curve 420ms，陰影跟著出現。頂部有免運進度條（8px pill，Green 填色、Pine 10% 軌道，寬度變化 500ms ease-out）。結帳按鈕是全寬 primary pill。Escape 關閉，焦點會回到原本的位置。

### Chat widget
- **Launcher：**右下角 56px 高的 Green pill，左邊是 Oat 圓裡放 Green 的掌印 symbol，Floating launcher 陰影。打開時往下 8px 並淡出。
- **Panel：**400px 寬（mobile 左右各留 12px），28px 圓角，從右下角 scale 0.95 → 1 長出來，260ms ease-out。Green header 放 symbol 頭像與 24px display 名稱。
- **Bubbles：**使用者是 Green 底 Oat 字、右下角收尖；AI 是白底 Pine 字、左下角收尖；15px，line-height snug。
- **Pick card：**白底、16px 圓角、Lifted card 陰影；縮圖 + 名稱 + 價格 + 「Add to cart」小 pill，加入後變 Sage「Added」。
- **Typing：**三顆 6px Green 圓點，900ms 上下跳，間隔 120ms。

### Crew paw glyph
完整的 logo 掌印，只把該成員的指墊（狗、你、小孩、貓）填 Green，其他指墊與掌心是 Sage 45%。用在「Meet the crew」四欄，64px → 96px。四欄之間用直線分隔，不是卡片。

### Hero paw（招牌時刻）
Green 圖區裡畫 logo 掌印（Oat 填色）：掌心從下方長出（700ms，延遲 120ms），四顆指墊各自從畫面外的四個方向飛入並 scale 0.85 → 1（900ms，延遲 200ms + 110ms × 序號），最後兩圈 Biscuit 虛線圓圈從 1.15 收進來（1200ms，延遲 700ms），並標上 DOG / YOU / KID / CAT / THE BAG。所有動畫都用 ease-out。

### Motion grammar
- **Ease-out**（`cubic-bezier(0.22, 1, 0.36, 1)`）：全站預設。UI 160–320ms；只有 hero 用 700–1200ms。
- **Drawer**（`cubic-bezier(0.32, 0.72, 0, 1)`，420ms）：只給 cart drawer。
- **Scroll reveal：**內容預設可見；JS 加上 `.reveal-ready` 後才把 `[data-reveal]` 藏起來，進入畫面時 opacity 0 → 1、上移 16px，600ms，每項延遲 70ms。
- **Cart bump：**數量徽章 scale 到 1.35，360ms。
- **Reduced motion：**hero、bump 動畫全部關閉；reveal 只剩 300ms 淡入、不位移；typing dot 改成 1.4s 純透明度閃爍；全站 transition 縮到 0.01ms；smooth scroll 關閉。

## Do's and Don'ts

### Do:
- **Do** 讓 Green 或 Pine 整塊佔掉 section 或大面板（32px 圓角），把 Oat 當場邊。
- **Do** 所有 display 文字用 Barlow Condensed 700 全大寫、line-height 0.92，尺寸用 clamp。
- **Do** 所有按鈕都做成 pill，icon-only 做成正圓，並套用 `.press` 的 0.97 縮放。
- **Do** Toast 只給 display 數字、價格和一個強調字；在 Oat 上只用 24px 以上。
- **Do** 綠底上的強調色和 focus outline 都換成 Biscuit。
- **Do** 掌印 symbol 一律從 `brand/logo/huddle-symbol.svg` 複製路徑，只動進場、不動最後一格。
- **Do** 浮動層（drawer、chat）的陰影用 Pine 色調；頁面內容保持平面。
- **Do** 動畫預設 ease-out `cubic-bezier(0.22, 1, 0.36, 1)`、160–320ms，並且每個動畫都寫好 reduced-motion 的版本。
- **Do** 小於 24px 的 Pine 文字在 Oat 上保持至少 70% 透明度。

### Don't:
- **Don't** 在標題上方放 kicker 或 eyebrow（小字、全大寫、加寬字距的標籤）。Section 編號只能是 h2 的一部分。
- **Don't** 做生活照 hero 加三張 benefit icon 卡片的 DTC 套路，也不要用 icon 三連排來講賣點。
- **Don't** 重畫、變形、或重新排版 logo 和掌印 symbol；不要用 Barlow 打出「HUDDLE」來代替正式 logo 檔。
- **Don't** 新增品牌色票以外的顏色；白色只能當輸入框與卡片表面。
- **Don't** 用中性黑色陰影或硬邊位移陰影。
- **Don't** 在商品圖的位置放假照片或 AI 生成的包裝；包裝定案前用 Bag placeholder。
- **Don't** 把 Nunito Sans 轉成全大寫，也不要給它加寬字距。
