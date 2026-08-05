# 部署說明

## ⚠️ 上線前必須先做這件事：後台沒有身分驗證

`/admin/appointments` 目前**任何人知道網址就能打開**，會看到所有客戶的姓名、電話、Email 與需求內容。

本機執行沒問題，但**一旦部署到公開網址，等同把客戶個資公開**。
這違反《個人資料保護法》第 27 條（保有個資者應採行適當安全措施），
外洩時可能面臨損害賠償與主管機關裁罰。

**在加上登入驗證之前，請勿部署到任何公開網址。**

可行做法（擇一）：

| 做法 | 難度 | 說明 |
|---|---|---|
| Vercel Password Protection | 最簡單 | Vercel 專案設定內建，整站或指定路徑加密碼 |
| Middleware + Basic Auth | 簡單 | 在 `middleware.ts` 攔截 `/admin/*`，比對環境變數中的帳密 |
| 正式登入系統 | 完整 | Auth.js／Clerk 等，適合日後多人使用 |

另外，目前預約資料存成本機 JSON 檔（`data/appointments.json`）。
Vercel 等平台的檔案系統是唯讀且不持久的，**部署後資料會遺失**。
正式營運需改接資料庫（Postgres／Supabase 等），並在時段欄位加上唯一鍵約束以確保撞號防護。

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
