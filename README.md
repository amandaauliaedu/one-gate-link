# One Gate Link (Vite + Google Sheets + Apps Script)

## 1. Spreadsheet
Sheet bernama **Database** dengan kolom `A = Branch Office`, `B = Link`, data mulai baris 2.
Spreadsheet ID sudah diisi di `appscript/Code.gs`.

## 2. Pasang Apps Script
1. Buka spreadsheet > **Extensions > Apps Script**.
2. Hapus isi default, tempel seluruh isi `appscript/Code.gs`.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
4. Klik Authorize, lalu salin URL yang berakhiran `/exec`.
5. Setiap mengubah Code.gs: **Deploy > Manage deployments > Edit > New version**.

## 3. Hubungkan ke website
Buka `src/config.js`, isi `API_URL` dengan URL Web App tadi.

## 4. Jalankan
```
npm install
npm run dev
```
Buka http://localhost:5173/
