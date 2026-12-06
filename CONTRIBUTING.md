# 協作流程

## 分支

- `main`：**正式版**，也就是上台展示的版本。不能直接 push。
- 其他工作都開新分支：`<你的名字>/<做什麼>`，例如 `rex/logo-final`、`amy/landing-page`。

## 流程

1. `git pull origin main`，從最新的 `main` 開分支
2. 小步 commit，訊息寫「做了什麼」，例如 `Add hero section`
3. 推上去開 PR，至少找 **1 位組員** review 後再 merge
4. merge 後到 `TASKS.md` 更新狀態

## 測試與正式環境

- 部署平台：Vercel（Root Directory 為 `web`）。原則是：PR 用 **preview 網址**測試，`main` 對應**正式展示網址**。
- **12/12 之後 `main` 凍結**，只修 bug，不加新功能。

## 檔案放哪

| 類型 | 位置 |
| --- | --- |
| 文件 | `docs/` |
| Logo、品牌素材 | `brand/` |
| 網站程式碼 | `web/`（Next.js，說明見 `web/README.md`） |
| AI 產出的圖片 | `brand/` 或 `assets/`，並在 `docs/prompt-log.md` 記一筆 |

## 不要放進 repo 的東西

- API key、密碼、`.env`
- 超過 20MB 的大檔案（影片、原始設計檔請放雲端硬碟，在文件裡貼連結）
- 課程教材原檔（HBS 個案與資料有版權）
