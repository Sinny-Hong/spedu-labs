---
name: exam-to-tts-html-single
description: 將考卷（PDF、DOCX、圖片或文字）轉換為「一題一頁」的單一獨立報讀 HTML 檔，供同事／他人協作製作或直接離線分享給學生與家長使用（不需上傳 JS 至網站）。開工前先確認不是要做成網站 JS 題庫或原卷排版 PDF。
---

# 段考報讀｜一題一頁獨立 HTML 版（協作／離線分享）

## 三種報讀 Skill 差別總表（務必區分）

| 技能名稱 | 輸出形式 | 誰使用／適用情境 | 優點 | 對應路徑 |
| :--- | :--- | :--- | :--- | :--- |
| **`exam-to-tts-js`**（網站 JS 題庫版） | 單一純資料 `.js` 檔（由共用母版載入） | **Sinny 自己製作、放上 `spedu-labs` 網站** | 改一次母版全站升級、檔案小、省 token | `classroom/tts-exam/SKILL.md` |
| **`exam-to-tts-html-single`**（本技能｜一題一頁獨立 HTML） | 單一獨立 `.html` 檔（內含題庫＋播放器） | **同事／他人協作製作**（無法上傳 JS 至網站）或**直接離線傳給學生** | 雙擊即開、不需網路與伺服器、可獨立分享 | `classroom/tts-exam/html-single/SKILL.md` |
| **`exam-to-tts-layout-pdf`**（原卷排版 PDF 版） | `HTML + 圖片資料夾`（或 `--embed` 單檔） | **未來有文字型 PDF 考卷、想保留紙本原貌**（點哪句唸哪句） | 文字型 PDF 免重打整卷、圖表位置與紙本完全一致 | `classroom/tts-exam/layout-pdf/SKILL.md` |

> **使用時機判斷**：如果使用者是 Sinny 本人且要把考卷放上 `spedu-labs`「段考報讀專區」，改用 `exam-to-tts-js`；如果想保留 PDF 紙本原排版，改用 `exam-to-tts-layout-pdf`；只有在**他人協作、無法上傳網站、或需要單一離線 HTML 檔**時，才使用本技能。

---

## 參考來源與模板

- 上游開源技能與模板：<https://github.com/chuoneone/exam_to_tts_html>
- 模板檔案：使用上游 `template.html`（只替換 `{{考卷名稱}}` 與 `{{QUESTIONS_DATA}}` 兩處佔位符，不改動播放器邏輯）。
- 也可改用 `spedu-labs/classroom/tts-exam/exam-to-tts-template.html`（需把原本讀取 `?data=...` 的邏輯改成直接內嵌 `window.examData`）。

---

## 核心功能規格（不可省略）

1. **點哪一句，只讀哪一句**：
   - `preamble` 與 `question` 拆成段落與句子 `<span>`，點擊只讀該句。
   - 選項 `<li class="option-item">` 點擊只讀該選項。
   - 依 `。？！…，,` 與換行切分；不可刪除數學、英文、單位與題號。
2. **整題播放與停止**：提供「唸題目 / 停止」按鈕，停止後清除 `.speaking` 標記。
3. **語音與語速**：下拉只列出 `lang` 以 `zh` 開頭的語音；語速 slider 預設 `0.9x`；找不到語音時自動重試並顯示提示。
4. **導覽與題號**：上一題、下一題、依 `section` 分組（`optgroup`）的題號下拉；切題時停止朗讀並清除 `.speaking`。
5. **無障礙與鍵盤操作**：Tab 聚焦句子／選項、Enter／空白鍵朗讀、左右方向鍵換題、`aria-live` 宣告「第 N 題，共 M 題」。
6. **必要 DOM id / class**：`#preamble-text`、`#question-text`、`#options-list`、`#question-select`、`#voice-select`、`#prev-btn`、`#next-btn`、`#replay-btn`、`#speed-control`、`#speed-value`、`.option-item`、`.speaking`。

---

## 工作流程與忠實轉換規則

1. **解析考卷**：DOCX 優先用結構化工具讀取段落與表格；PDF／圖片先轉成頁面圖檢查版面再抽文字。圖表題逐題核對。
2. **建立 `questions` 資料物件**：
   - `section`：大題名稱（例：`"單題"`、`"閱讀題組"`、`"填充題"`）。
   - `displayId`：題號字串（例：`"1"`、`"27-28"`）。
   - `preamble`：引文或文章，無則設為 `null`。**閱讀題組共同文章只放在第一題**，同題組後續題目設為 `null`；只有 `section` 為 `"閱讀題組"` 時模板才會延續文章。
   - `question`：完整題目文字（含題號）。
   - `options`：選擇題選項陣列（例：`["(A) ...", "(B) ..."]`）；非選擇題設為 `null`。
3. **嚴禁自我解釋與腦補（零增字原則）**：圖片／表格只提取原卷上寫的文字，不翻譯成白話文、不加提示、不補推論。
4. **數學式處理**：算式、乘除（`\times`、`\div`）、分數（`\frac{}{}`）、次方（`^`）、根號（`\sqrt{}`）、比例（`:`）、幾何符號（`\triangle`、`\angle`、`\parallel`、`\perp`）統一用 `$...$` 包覆；冒號只在 `$...$` 內才會唸成「比」，時間（`10:30`）與英文標籤不受影響。
5. **套用模板與輸出**：讀取 `template.html`，只替換 `{{考卷名稱}}` 與 `{{QUESTIONS_DATA}}`（不含外層 `[` `]`），輸出單一 `.html` 檔（檔名建議用考卷名稱）。

---

## 輸出前驗證清單

- [ ] `questions.length` 與原卷題數相同，題號與各題 `options` 數量正確。
- [ ] 無保留任何模板預設題目，無自行增減或腦補文字。
- [ ] 抽出 `<script>` 以 `node --check` 確認 JS 語法無誤。
- [ ] 以瀏覽器開啟確認：首題有題幹與選項、點單句只標記／朗讀該句、換題與停止正常、console 無錯誤。
- [ ] 若無法在目前環境做瀏覽器實測，回報中必須明講原因。

## 分享署名

對外分享報讀教材時，請附上署名：

> 本教材使用米克師「教學 Skills 專區」（https://spedmix.com/skills）製作。
