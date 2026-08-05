# 部署說明

## 後台存取控制（已實作）

`src/middleware.ts` 以 HTTP Basic Auth 保護下列路徑：

| 路徑 | 說明 |
|---|---|
| `/admin/*` | 預約管理後台，含全部客戶個資 |
| `/api/appointments/*` | 管理用 API（改狀態、重設資料） |

客戶端的 `/api/appointment/*`（**單數**）維持公開，預約流程不受影響。

### 部署時務必設定這兩個環境變數

```
ADMIN_USER=your-account
ADMIN_PASSWORD=用密碼管理器產生的 20 字以上隨機字串
```

**未設定時的行為是刻意設計的**：

- 開發環境（`npm run dev`）→ 放行，終端機顯示警告
- 正式環境（`npm run build && npm run start`）→ 一律回 **503 擋下**

也就是說，若你忘了設環境變數就部署，**後台會打不開，而不是把客戶個資公開**。
這個 fail-closed 行為請勿改成「沒設定就放行」。

實測結果：無憑證 401、密碼錯誤 401、正確憑證 200、未設定帳密 503、
公開頁面與客戶預約 API 全部不受影響。

> Basic Auth 的帳密以 Base64 編碼傳輸，等同明文。
> **務必部署在 HTTPS 之下**（Vercel、Cloudflare Pages 等預設都有）。
> 日後若要多人使用或需要操作稽核，再換成 Auth.js／Clerk 等正式登入系統。

---

## ⚠️ 仍未解決：資料不會持久保存

預約資料目前寫在本機 JSON 檔（`data/appointments.json`）。
Vercel 等平台的檔案系統是唯讀且不持久的，**部署後預約資料會遺失**。

正式營運前必須改接資料庫（Postgres／Supabase 等），
並在時段欄位加上唯一鍵約束，才能真正確保撞號防護
（目前的防護在多個執行個體同時寫入時可能失效）。

---

## 上線前的其他待辦

1. **換網域**：`src/app/page.tsx` 的 `SITE_URL` 與 `src/app/layout.tsx` 的 `metadataBase`，
   兩處的 `https://example.com` 都要換成正式網域。
2. **填成交數據**：`src/app/page.tsx` 的 `PROOFS`，填好後把 `placeholder` 改成 `false`；
   查不到的欄位整筆刪除，不要放推估值。
3. **填客戶見證**：同檔的 `VOICES`。尚未取得任何見證前，把 `VOICES` 設為 `[]`，
   整個區塊就不會顯示（空的見證區比沒有見證區更傷信任）。
4. **加 `robots.txt` 與 `sitemap.xml`**：可用 Next.js 的 `app/robots.ts` 與 `app/sitemap.ts` 產生。

---

## 本機執行

需要 Node.js 20.9 以上。

```bash
npm ci
npm run check
npm run build
npm run dev
```

開啟 http://localhost:3000

| 路徑 | 內容 |
|---|---|
| `/` | 個人形象官網（對外主頁） |
| `/card` | 電子名片 |
| `/card/booking` | 線上預約 |
| `/admin/appointments` | 預約管理後台（**須加驗證才可公開**） |

> Windows 若 `node` 指令找不到，是因為 Node.js 沒加入 PATH。
> 實際位置在 `C:\Program Files\nodejs\`，可改用完整路徑，
> 或把該目錄加入系統環境變數 PATH。

---

## 樣式架構

- `src/app/globals.css`：名片、預約、後台的樣式（app 內部）
- `public/site.css`：形象官網樣式，**所有選擇器都收斂在 `.site` 之下**

兩份 CSS 的變數名稱有重疊（`--ink`、`--line`、`--shadow`），
因此 `site.css` 的調色盤掛在 `.site` 而非 `:root`。
**新增形象官網樣式時請維持 `.site` 前綴**，否則會污染 app 其他頁面。

顏色使用原則見 `site.css` 開頭註解：CIS 原色（黃 `#F9BE00`、綠 `#009750`）
對比不足，**只能用於色塊與背景**；文字請用 `--gold-text` / `--green-text`。
