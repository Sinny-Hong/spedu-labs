---
name: sinny-voc-handout
description: Sinny's end-to-end workflow for converting past special education vocational ability assessment exams (職業能力評估歷屆操作考古題：全國／臺北，每年 4 關) from PDF into standalone interactive A4 double-sided task-card HTML handouts for Sinny Spedu Labs (life/assessment-voc/). Use whenever the user asks to extract, simplify, draw station diagrams for, or build interactive HTML task cards for 職業能力評估 / 職業評量 / 操作題 / 實作關卡.
---
# Sinny 職業能力評估歷屆考古題｜互動式任務卡製作技能

本技能整理自 104 學年度全國職業能力評估定稿規格（母版：`life/assessment-voc/nat_voc_104.html`），適用於 **Sinny Spedu Labs（異想教室）** `life/assessment-voc/` 專區。與筆試（`sinny-assessment-handout` / `life/assessment/`）**完全分開管理**。

---

## 一、資料夾與命名規則

- 任務卡資料夾：`life/assessment-voc/`
- 互動切換入口頁：`life/library-voc.html`
- 離線備援清單：`life/assessment-voc/voc-manifest.js`（`window.VOC_ASSESSMENT_MANIFEST`）
- 生活教育入口卡片：`life/index.html`「能力評估」區塊
- 檔名格式：`<地區碼>_voc_<3位數民國年>.html`（`nat_voc_104.html`、`tpe_voc_113.html`）

## 二、母版規格（基準：`nat_voc_104.html`）

1. **頂部單排工具列**：類別膠囊、年度標題、關卡下拉選單（`104-1｜...` ～ `104-4｜...`、`全部展開`）、`ㄅ 注音`、`🔊 朗讀`、`🖨 列印 ▾`。
2. **左欄固定高度**：上方 `.visual-box`（`336px` Inline SVG 示意圖）；下方 `.left-tabs-box`（`206px` 固定高、內部捲動），統一深藍配色三合一分頁：`📦 備品` / `✅ 檢核要點` / `⚠️ 本關陷阱`（白底黑字＋`<mark class="hl">` 黃色螢光筆重點）。
3. **右欄**：放大任務框（`16.5px` 標題、`19px` 內容、`20px` 內嵌獨立碼錶）＋無方框條列式 5 步驟檢核表（標題列右側放進度與 `↺ 清空`）。
4. **A4 雙面列印 2 頁（正反面 1 張＝4 關）**：
   - 學生版／注音版：放大填滿半面 A4、隱藏左下三合一框。
   - 教師版：列印時 JS 自動將 `[data-pane="check"]` 移至右欄 `.teacher-check-slot`（印完還原），左下留備品＋本關陷阱。
   - 右上角 `姓名：_____ 時間：__分__秒` 固定 `13pt` 粗體。

## 三、驗收清單

1. 4 關內容、數量、顏色、陷阱忠於原卷 PDF；4 張 SVG 無溢出重疊。
2. 桌機 `1280×760` 實測三分頁統一配色、固定高度不跳動。
3. 無頭 Chrome 實測：學生版 = **2 頁**、教師版 = **2 頁**（零裁切）。
4. 同步更新 `life/assessment-voc/voc-manifest.js`。
