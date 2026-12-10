# ALP 郵件包裹簽收系統（Firebase + GitHub Pages）

- `index.html`：同事掃 QR Code 開啟，**不用登入**。選公司／部門 → 跳出該單位窗口（或選「其他」自填姓名）→ 勾選收發室登記的信件／包裹（沒勾＝退回）→ 簽收確認。
- `desk.html`：收發室專用（需登入）。來件登記（自動編號 MMDD-NN）、簽收紀錄（依單位分開，已領取在上、未領取／退回在下）、匯出 Excel、QR Code。

---

## 一、Firebase（約 10 分鐘）

1. 到 https://console.firebase.google.com → **新增專案**（例如 `alp-mailroom`），Google Analytics 可關閉。
2. 專案首頁點 **`</>` 網頁** 新增應用程式 → 取個名字 → 會出現一段 `firebaseConfig = {...}`。
   把裡面的值貼到 **`js/config.js`** 最上面的 `firebaseConfig`（取代「請貼上」）。
3. 左側 **Build → Authentication → 開始使用 → Sign-in method**，啟用：
   - **匿名**（同事免登入用）
   - **電子郵件／密碼**（收發室用）
4. Authentication → **Users → 新增使用者**：建立收發室帳號，例如 `mailroom@alp.global` ＋ 密碼（自己設定、自己保管）。
5. 左側 **Build → Firestore Database → 建立資料庫** → 位置選 `asia-east1 (台灣)` → 以「正式版模式」建立。
6. Firestore → **規則** 分頁：把 `firestore.rules` 整份內容貼上。
   第 12 行的 `'mailroom@alp.global'` 改成你第 4 步建立的帳號（可放多個，用逗號分隔）→ **發布**。
7. Authentication → **Settings → 已授權網域** → 新增 `你的GitHub帳號.github.io`。

## 二、GitHub Pages

1. GitHub 新建 repository（例如 `alp-mailroom`，Public）。
2. **Add file → Upload files**，把整個資料夾內容（`index.html`、`desk.html`、`css/`、`js/`）拖進去 → Commit。
   （`firestore.rules`、`README.md` 一起上傳也沒關係。）
3. **Settings → Pages** → Source：`Deploy from a branch`，Branch：`main` / `(root)` → Save。
4. 約 1 分鐘後網址生效：
   - 同事簽收：`https://你的帳號.github.io/alp-mailroom/`
   - 收發室：`https://你的帳號.github.io/alp-mailroom/desk.html`

## 三、開始使用

1. 開 `desk.html` 用收發室帳號登入。
2. 「QR Code」分頁 → 下載／列印 QR，貼在收發室。
3. 每天在「來件登記」輸入單位、信件／包裹、寄件人 → 系統給編號，寫在信封上。
4. 同事掃碼簽收；「簽收紀錄」可看各單位狀態並匯出 Excel。

## 修改單位或窗口

編輯 `js/config.js` 的 `UNITS`：`reps` 第一個是主要窗口、第二個是代理窗口；`reps: []` 表示沒有窗口（只能選「其他」）。改完重新上傳到 GitHub 即可。

## 安全性說明

- 收發室「QR Code」頁產生的 QR Code 網址含有通行碼（`?k=...`）。同事掃碼時背景自動驗證，不用輸入任何東西；只知道網址、沒有通行碼的人看不到資料，也不能簽收。
- 通行碼只存在 Firebase（`config/access`）和 QR Code 裡，不在 GitHub 的檔案中。QR Code 外流時，在 QR Code 頁按「更換 QR Code」，舊的立刻失效，再重新列印即可。
- 同事端用 Firebase 匿名登入（背景自動），只能把「待簽收」改成「已領取／退回」並寫簽收人，不能新增或刪除。
- 只有規則裡列出的收發室帳號能登記、刪除、看完整紀錄、管理通行碼。
- 網頁設定了 noindex，請搜尋引擎不要收錄。
- `firebaseConfig` 放在網頁裡是正常的（Firebase 設計如此），安全靠 Firestore 規則把關。
