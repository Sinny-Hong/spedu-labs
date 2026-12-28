// Spedu Labs 文法目錄卡片資料
// 本檔只保存卡片與分類資訊；分類捲動與卡片開啟由 index.html 及共用程式負責。
window.GRAMMAR_DATA = [
  // ==== 互動式電子講義 ====
  { id: "topic-hub", category: "互動式電子講義", tag: "文法講義", title: "主題式文法", desc: "依文法主題切換互動講義，搭配點讀、練習與列印功能", filename: "library-topic.html", themeColor: "#3B82F6", newTab: true },
  { id: "reading-hub", category: "互動式電子講義", tag: "閱讀教材", title: "閱讀測驗", desc: "集中瀏覽閱讀教材，保留提示、批改、解答、語音與列印功能", filename: "library-reading.html", themeColor: "#EC4899", newTab: true },
  { id: "grammar-library", category: "互動式電子講義", tag: "Level 3", title: "三階段文法", desc: "保留原有 37 份單頁三階段文法講義，依主題分類切換", filename: "library-level3.html", themeColor: "#3B82F6", newTab: true },
  { id: "life-english-hub", category: "互動式電子講義", tag: "電子講義與 PDF", title: "生活英文", desc: "單字、生活情境、能力評估與可列印教材，支援 HTML 講義及 PDF 預覽", filename: "library-life-english.html", themeColor: "#14B8A6", newTab: true },

  // ==== 日常英文 ====
  { id: "e1", category: "日常英文", title: "📝 評估｜生活英文 (V1)", desc: "高中職特教班及資源班生活英語聽說讀寫綜合評量 (第一版)", filename: "exam-lifeenglish-v1.html", themeColor: "#14B8A6" },
  { id: "card-builder", category: "日常英文", title: "英文賀卡製作｜English Card Builder", desc: "選擇收件人、節慶祝賀、想說的話與寄件人，組合英文賀卡並查看寫法提示", filename: "card-builder.html", themeColor: "#14B8A6" },
  { id: "match-hub", category: "日常英文", tag: "4 合 1 配對板", title: "🧩 課堂互動配對板", desc: "整合英文數字、家人稱謂、時間日期與人稱代名詞四款配對板，支援語音、計時與課堂切換", filename: "library-match.html", themeColor: "#F43F5E", newTab: true },

  // ==== 互動遊戲 ====
  { id: "ecity-hub", category: "互動遊戲", tag: "系列總入口", title: "E-City 異想城市", desc: "集中切換家庭、小鎮、購物、時間與方向等生活情境遊戲", filename: "../library-ecity.html", themeColor: "#F59E0B", newTab: true },
  { id: "g1", category: "互動遊戲", title: "🎮 遊戲｜地心探險數字挑戰", desc: "挑戰大考驗！熟悉英文數字 1～100000 聽力、大小與發音", filename: "game-corenum.html", themeColor: "#F43F5E" },
  { id: "g3", category: "互動遊戲", title: "🎮 遊戲｜小啾的時光農場", desc: "解鎖時光任務！訓練年月日、星期、小時、分鐘及秒針判讀", filename: "game-timefarm.html", themeColor: "#F43F5E" },

];

window.GRAMMAR_CATEGORIES = [
  "互動式電子講義",
  "日常英文",
  "互動遊戲"
];
