---
name: sinny-grammar-handout
description: Sinny's end-to-end workflow for English grammar curriculum breakdown (文法拆解), Word handout design (Word 母版 v0.1), and interactive HTML e-handout production (電子互動講義母版 v1.4) for Sinny Spedu Labs (eng-grammar/topic/). Use whenever the user asks to break down a grammar topic, design grammar exercises/worksheets, produce a grammar Word handout, or convert a grammar Word (.docx) handout from Google Drive into an interactive HTML electronic handout on Spedu Labs.
---
# Sinny 英文文法拆解與電子檔講義製作指南

本技能整合 Sinny 雲端硬碟《英文文法拆解與題型設計規格 v2.0》、《Word 母版與製作說明 v0.1》與 Spedu Labs `eng-grammar/topic/TEMPLATE_RULES.md`（母版 v1.4），涵蓋「概念拆解 → 正式 Word A 卷 → HTML 互動電子講義 → 網站收錄與驗收」完整流程。

---

## 一、核心檔案與來源優先順序

### 1. 雲端硬碟位置（使用 `gdrive` CLI）
- **115 上課講義資料夾**：`1cXXBKu2XYdBD8fTwcSZxaWXMDQp_iq29`
- **Grammar Topic 資料夾**：`1Zvo71xconzCCeub47J2cG54q-E16diGb`
  - 文法拆解規格：`Sinny_英文文法拆解規格_v1.1_修訂草案.docx`（內文 v2.0，`1zXaEZheOpyJQ_Q6YeSEk5Xuq8jUWruVL`）
  - Word 可視母版：`Sinny_文法講義word模板_v0.1.docx`（`1izYkQN1WFWlCfrQDua84Zq8IqcSTqAit`）
  - 文法講義進度表：`文法講義完進度表.docx`（`1qVinYINopuz8rv-EyC6K53uf6Tnss6Eq`）
  - 各單元紙本定稿：`A02`～`F12` 系列 `.docx`（例如 `A10_助動詞can.docx`）
- **版本確認**：若 Drive 存在同名檔案，務必檢查父資料夾是否為 `Grammar Topic` 並核對最新 `modifiedTime`，以最新正式版本為準。

### 2. Spedu Labs 網站端（`Sinny-Hong/spedu-labs`）
- 轉換規格：`eng-grammar/topic/TEMPLATE_RULES.md`
- 最新正式 HTML 母版：`eng-grammar/topic/grammar_topic_master_v1_4.html`
- 共用點讀／手寫／紙面縮放：`eng-grammar/topic/tts-ink-v1.css`、`eng-grammar/topic/tts-ink-v1.js`
- 備援目錄清單：`eng-grammar/topic/topic-manifest.js`（由 `generate-topic-manifest.ps1` 依自然排序產生）
- 專區入口頁：`eng-grammar/library-topic.html`

### 3. 來源優先順序
1. **最新正式 Word**：章節、小節、規則、例題、提示、表格、圖片、題目與答案的唯一內容依據。
2. **最新正式 HTML 母版**：畫面、元件標記、互動、批改、原位解答、導覽與學生／教師列印依據。
3. **`TEMPLATE_RULES.md`**：轉換限制與驗收規範。

> **鐵律**：內容忠實度優先於自動化程度。Word 與母版無法直接對應時，列出落差並回報教師；絕不自行刪除、改寫、簡化教材或增補未經核定的題目。

---

## 二、階段一：文法拆解與題型設計（v2.0 規格）

### 1. 拆解原則
- **核心原則：一次只增加一個主要變因。**
- 先分析必要概念、先備能力與不同運作規則；若存在兩套以上規則，先找分流點，分開練習再整合。
- 每小節只新增一個主要判斷，其餘未教條件先固定或直接提供。
- 先教可預測、可重用的共通規則，再加入例外；大量內容找生成規律，不要求逐項死背。
- 形式變化學完後，立即安排對應句型的小範圍應用。
- 區分「核心必教／補強選用／暫緩」，不因教科書篇幅而全列必教。

### 2. 教學順序
**辨識 → 操作 → 產出 → 整合**（最後一章固定為**延伸挑戰題**）
1. **辨識**：先看出線索（主詞、be 動詞、助動詞、字尾、時間詞、句序、標點）。
2. **操作**：規則選擇、詞形變化、資訊對應或句型排序。
3. **產出**：局部填空 → 完整拼寫、句型轉換、造句。
4. **整合**：跨規則綜合判斷與會考型挑戰題。
- 提示板、分類表與查找工具為有效學習代償，不要求全背熟才作答。

### 3. 教學目標與題型決策
拆解每個小節時，**同步決定主要題型、建議題數與一題已完成例題**：

| 教學目標 | 優先考慮題型 |
| --- | --- |
| 快速分流、局部辨識 | 二選一、單選題 |
| 判斷常見錯誤 | 是非題（○／×） |
| 建立兩組資訊關係 | 左右配對題 |
| 多個規則之間選擇 | 選擇題、分類題 |
| 整理可查找的規則 | 提示表、橫向規則表 |
| 單純練習語序 | 句型排序 |
| 實際產生詞形或關鍵字 | 局部填空／字庫填空 |
| 操作已知句型骨架 | 句型轉換 |
| 完整句子產出 | 中翻英、碎片提示、空白造句 |

### 4. 題庫取捨、例題與難度
- **一大題只保留一種主要作答方式**；不混用圈選、選擇、是非、填空與開放回答。
- 每加一種題型須回答：「刪掉它，學生會少練到哪一種能力？」若只是換方式考同一件事，直接刪減。
- **例題規則**：新作答方式首次出現必附「已完成例題」，同時示範規則與作答位置，且不加入未教新變因。
- **只做完整 A 卷母題庫**（不主動做 B 卷）：同題組內題目**由易到難**（前段基本辨識 → 中段換詞/主詞/情境 → 後段同目標較複雜判斷），方便教師直接刪除各題組最後幾題產出精簡 B 卷。
- 教師答案必須依最終正文逐題重新建立與核對，不得沿用舊版答案序列。

### 5. 交接檢查表（討論定稿必確認）
每小節確認 11 項：`小節名稱`、`教學目標`、`先備能力`、`新增負荷`、`固定條件`、`辨識線索`、`主要題型`、`建議題數`、`完成例題`、`難度順序`、`後續銜接`（不適用者標「不適用」）。**須教師確認後才進入正式 Word 製作。**

---

## 三、階段二：正式 Word 講義製作（指令 A）

1. 複製最新版 `Sinny_文法講義word模板_v0.1.docx` 製作完整 A 卷，直接沿用其頁面、頁首頁尾與段落樣式，不憑印象重建。
2. **版面與字型**：
   - A4 直式，邊界起始值 1.27 cm；使用真正 Word 頁首／頁尾與自動頁碼。
   - 中文「台灣圓體-Light」，英文「Comic Sans MS」（確認小寫 a/g、大寫 I 與小寫 l 易辨認）。
   - 所有可見文字（含頁首、頁尾、表格、說明）下限 **14 pt**。
3. **層級與樣式**：
   - 首頁第一行：講義名稱（22pt 靠左、單行）＋班級、姓名（14pt 靠右）。
   - 章標題 `SinnyChapter`（18pt）、小節 `SinnySection`（16pt 凸排）、內文／提示／題目 `SinnyBody` / `SinnyTip` / `SinnyExercise`（14pt 凸排內縮，不以連續空白撐齊）。
4. **作答與答案規範**：
   - 選擇題預附前方作答括號，保留題幹缺字底線；字庫使用有邊框 Word 原生表格。
   - 只產出 A 卷，教師答案依最終正文逐題核對；逐頁檢查字級下限、縮排、漏括號與跨頁斷題。

---

## 四、階段三：Word 轉 HTML 電子互動講義（指令 B）

### 1. 事前準備與單檔獨立原則
1. 完整讀取 `eng-grammar/topic/TEMPLATE_RULES.md` 與 `eng-grammar/topic/grammar_topic_master_v1_4.html`。
2. 解析最新正式 Word 的全部 XML 內容（段落、樣式、粗體/底線/色塊、表格、頁首/頁尾、圖片、例題、小提醒、自我檢查、教師答案），逐頁盤點並建立元件對照表。
3. 複製母版為新獨立檔案：`eng-grammar/topic/topic_<代碼>_<英文slug>.html`（例如 `topic_a10_can.html`）。
4. 保留共用引用 `<link rel="stylesheet" href="tts-ink-v1.css">`、手寫工具列／SVG 層與 `<script src="tts-ink-v1.js"></script>`。
5. **嚴禁**：修改母版、`TEMPLATE_RULES.md` 或其他已完成講義；嚴禁重寫 `grade`、`showAnswer`、`clear`；嚴禁把原位解答移至頁尾。

### 2. 頁首、工具列與列印頁碼設定
- `<title>`：`《文法講義》<主題名稱>`（例：`《文法講義》助動詞 can`）
- `<header class="toolbar">`：`<strong><代碼>｜<主題名稱></strong>`（保留 TTS、手寫、章節目錄、列印 ▾ 按鈕）
- `<header class="pagehead">`：`<h1>《文法講義》<主題名稱></h1>` 與 `班級：______　姓名：____________`
- `@page` `@bottom-right`：`content:"<主題名稱>　P" counter(page);`
- 若講義含是非題且 section `id` 不是 `tf`，務必在 `<style id="lesson-content-adaptations">` 補上 `@media print{.tf-choice{display:none!important}}`，確保所有是非題列印時皆隱藏題末 `○ ×` 按鈕。

### 3. 母版 v1.4 元件對應速查
| Word 題型／區塊 | HTML 元件與標記 | 功能鍵配置 |
| --- | --- | --- |
| 單元規則表／對照表 | `<section class="section">` + `.plain-table`（可搭 `.teaching-note`、`.teaching-cards`、`.teaching-key`、`.teaching-clue`） | 無 |
| 單選題（2/3/4 選 1） | `data-type="choice"`；`.q[data-correct="A/B/C/D"]`、`.q-prefix.response .chosen`、`.options .choice[data-value]` | 批改、（提示）、清空、解答 |
| 是非題（○／×） | `data-type="choice"`；`.q[data-correct="○"或"×"]`、`.q-prefix.response .chosen`、`.choice.tf-choice[data-value]` | 批改、清空、解答 |
| 圈選題（單選） | `data-type="circle"`；`.q[data-correct]`、`.choice[data-value]` | 批改、清空、解答 |
| 表格多選圈選 | `data-type="multi"`；`.plain-table.subject-table` + `button.multi-choice[data-correct="true/false"][aria-pressed="false"]` | 批改、清空、解答 |
| 局部填空／前後改寫 | `data-type="display"`；`.q-prefix`（無 `.response`）+ `.slot`（可選 `.medium`/`.long`）內放 `.placeholder` + `.solution` | （提示）、清空、解答 |
| 左右配對 | `data-type="match"`；`.match-layout`（`.match-row[data-correct]` + `.bank-opt[data-value]`） | 批改、清空、解答 |
| 表格式填空 | `data-type="display"`；`.plain-table` 內 `.cell-answer` | 解答 |
| 橫向規則表 | `data-type="display"`；`.rule-table` 內 `.slot` | 解答 |
| 句型排序 | `data-type="order"`；`.order-row[data-correct="詞1\|詞2\|..."]`、`.order-prompt`、`.word-bank .word-card[data-token]`、`.word-bank-print`、`.word-zone`、`.sentence-answer` | 批改、清空、解答 |
| 空白造句／句型轉換／簡答 | `data-type="display"`；`.sentence-row`（`.sentence-zh` + `.sentence-en` 含 `.solution` 與可選 `.sentence-hint`），或單題多行改寫（肯／否／疑各一條 `.sentence-en`） | （提示）、清空、解答 |
| 三行句型改寫（分層鷹架） | `data-type="rewrite"`；`.rewrite-q` + `.answerrow` + 三層 `.scaffold-*` + `.answer-overlay` | 提示／鷹架鈕、清空、解答 |
| 短文逐字圈選 | `data-type="hunt"`；`button.hunt-word[data-position][data-correct][aria-pressed="false"]` | 批改、清空、解答 |
| 作答指示／例題／小提醒 | `.instruction`、`.sample`、`.note` 或 `.teaching-note` | 無 |

> **排序題 `data-correct` 細節**：`data-correct` 以半形 `|` 分隔，且每個 token 須與 `.word-card[data-token]` **完全一致**；若 Word 排序題無中文題幹，`.order-prompt` 只放題號（如 `1.`），`word-bank-print` 會在載入時自動以 ` / ` 串接列印詞庫。

### 4. Topic 專區收錄
1. 更新 `eng-grammar/topic/topic-manifest.js`，依自然排序（`grammar_topic_master` → `topic_a02` → `topic_a03` → …）加入 `{"file":"topic_xxx.html","title":"《文法講義》..."}`（格式與 `generate-topic-manifest.ps1` 一致）。
2. `library-topic.html` 會線上掃描 `eng-grammar/topic/` 並以 `topic-manifest.js` 作為離線／備援清單，不需修改 `library-topic.html` 或 `grammar-cards.js`。

---

## 五、階段四：驗收檢查表（交件前必做）

- [ ] **內容核對**：章節、小節、題組順序、題數、選項數與最新正式 Word 100% 一致；規則、例題、小提醒、自我檢查、表格與圖片皆未遺漏。
- [ ] **答案核對**：逐題自行重算並與 Word 教師答案表比對 `data-correct`、`.solution`、`.cell-answer`、`.sentence-answer`；若 Word 正文與解答表有出入，主動回報教師。
- [ ] **互動實測**：以瀏覽器（桌機 + 手機寬度 ≤650px）實測點選、排序（點選進作答區與退回）、批改（答對變綠／答錯取消／未作答提示）、清空、原位解答切換（隱藏後恢復學生原作答）、章節目錄跳轉、TTS／手寫／紙面縮放。
- [ ] **無溢出與凸排**：桌機與手機寬度均無水平溢出，題號與括號維持凸排。
- [ ] **雙模式列印檢查**：
  - **學生版**：無任何正解、無提示底色、無功能按鈕與 `.tf-choice`，排序顯示斜線分隔詞庫與空底線。
  - **教師版**：原位顯示紅字解答，排序與造句保留底線，大題標題僅留文字（無外框底色），右下角顯示單元名與 `P` 頁碼。
- [ ] **Git 範圍乾淨**：僅新增該講義檔與更新 `topic-manifest.js`，未動到母版或其他既有講義。
