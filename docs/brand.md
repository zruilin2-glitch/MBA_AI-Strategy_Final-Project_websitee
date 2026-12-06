# 品牌（Brand）

狀態：**定案：HUDDLE**（2026-12-06 組內投票）

給組員看的一頁式指南：`brand/huddle-brand-guide.png`（設計包裝、行銷素材前先看）

## 名稱

- **HUDDLE**，標語 **For the whole family**
- 概念：球賽中隊員圍成一圈。家人和毛孩為了一包零食圍成一圈
- 只用英文名，logo 上不放中文

## Logo

掌印的四顆指墊分別是狗（垂耳）、大人（最大）、小孩（小）、貓（尖耳），掌心是大家共享的那包零食。

| 檔案（`brand/logo/`） | 用途 |
| --- | --- |
| `huddle-logo-primary.svg/.png` | 預設版本（直式） |
| `huddle-logo-reversed.svg/.png` | 深色、綠色背景 |
| `huddle-logo-horizontal(-reversed).svg/.png` | 網站導覽列、簡報頁首 |
| `huddle-logo-mono-black.svg/.png` | 單色印刷 |
| `huddle-symbol(-reversed).svg/.png` | 只用圖案 |
| `favicon.svg`、`favicon-32.png`、`apple-touch-icon.png`、`icon-512.png` | 網站圖示、社群頭貼 |

- 文字已轉外框，任何電腦開都不會跑版。PNG 為透明背景
- 重新產生：`python3 brand/source/build_logo.py brand/logo`（需要 macOS 系統字體 DIN Condensed、Avenir Next）
- 規則：四周留一顆指墊寬的空白；最小寬度主要版 120px、圖示 24px；不要變形、換色、加效果，也不要重打字

## 色票

網站直接用 `brand/tokens.css`。

| 名稱 | HEX | 用途 |
| --- | --- | --- |
| Huddle Green 球場綠 | `#2F5D3A` | 主色：logo、標題、按鈕 |
| Pine 深松綠 | `#1E3B27` | 內文字、深色背景 |
| Toast 烤餅棕 | `#9A6E42` | 副色：標語、重點（放在燕麥白上只用於 24px 以上的大字，對比 3.9） |
| Oat 燕麥白 | `#F4EFE3` | 主背景 |
| Sage 鼠尾草 | `#A8BC9C` | 輔助：插圖、標籤底色 |
| Biscuit 餅乾黃 | `#E3C79A` | 輔助：綠底上的強調、包裝點綴 |

比例約為 60% 燕麥白、25% 球場綠、10% 烤餅棕、5% 輔助色。

## 字體（Google Fonts）

- 標題：**Barlow Condensed** Bold，全大寫
- 內文：**Nunito Sans**
- 中文（僅內部簡報）：Noto Sans TC
- Logo 本身用的是 DIN Condensed Bold，已轉外框，不需要另外安裝

## AI 生圖提示詞

完整版在指南海報上。重點是一律附上色碼，並要求 AI **不要畫 logo 或品牌文字**，留白後再貼上正式檔。

## 提案紀錄

5 案投票：Common Bowl、DEN、AllBite、**Huddle（勝出）**、Plus One。提案稿與投票圖已刪除，正式檔一律用 `brand/logo/`。

撞名初查：2026/12/5 用網路搜尋，美國零食與寵物零食類沒有找到同名品牌。**還沒做正式商標檢索**，請到 [USPTO Trademark Search](https://tmsearch.uspto.gov/) 查「HUDDLE」在第 31 類（寵物食品）和第 29、30 類（零食）的狀況。「huddle」是常見英文字，撞到的機率不低；但課堂專題不會真的註冊，查一下在簡報被問到時有答案就好。

已淘汰的候選：PackMate（跟狗零食品牌 Pawmate 太像）、Crumb Crew（跟 Crumbl 的「Crumbl Crew」太像）。
