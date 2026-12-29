window.INFO_CATEGORY_META = [
  {
    id: "共同必看（所有家長）",
    shortLabel: "共同必看",
    audienceKey: "common",
    badge: "🌐 所有家長必看",
    tone: "navy",
    subtitle: "不管孩子屬於哪一種障礙類別，準備升學前都建議先從這 4 張看起。"
  },
  {
    id: "非智能障礙專屬（一般高中職）",
    shortLabel: "非智能障礙專屬",
    audienceKey: "non-id",
    badge: "📘 非智能障礙",
    tone: "blue",
    subtitle: "適用學習障礙、情緒行為障礙、自閉症（無伴隨智障）、肢障、聽視障等，採書面審查與 3-3-10 志願選填。"
  },
  {
    id: "智能障礙專屬（綜合職能科）",
    shortLabel: "智能障礙專屬",
    audienceKey: "id",
    badge: "🟠 智能障礙",
    tone: "orange",
    subtitle: "適用輕度、中度智能障礙或兼有智障之多障學生，採能力評估、切截點分流與現場唱名分發。"
  }
];

window.INFO_CATEGORIES = window.INFO_CATEGORY_META.map(item => item.id);

window.INFO_DATA = [
  {
    id: "admission-pathways",
    category: "共同必看（所有家長）",
    audienceKey: "common",
    audienceBadge: "🌐 所有家長",
    tag: "升學管道",
    title: "國中畢業升學管道",
    desc: "快速認識一般升學、適性輔導安置，以及身心障礙學生可申請的加分與應考協助。",
    filename: "admission-pathways.html",
    themeColor: "#123f77"
  },
  {
    id: "placement-guide",
    category: "共同必看（所有家長）",
    audienceKey: "common",
    audienceBadge: "🌐 所有家長",
    tag: "適性安置",
    title: "認識適性輔導安置",
    desc: "看懂申請資格、兩類安置（一般高中職 vs. 綜合職能科）流程差異與常見 Q&A。",
    filename: "placement-guide.html",
    themeColor: "#123f77"
  },
  {
    id: "placement-selector",
    category: "共同必看（所有家長）",
    audienceKey: "common",
    audienceBadge: "🌐 雙管道適用",
    tag: "志願選填",
    title: "臺南區互動志願選填練習",
    desc: "內含「一般高中職 3-3-10 選填」與「綜合職能科 6 校排序」雙模式，可模擬排序並列印。",
    filename: "placement-selector.html",
    themeColor: "#123f77"
  },
  {
    id: "tainan-schools",
    category: "共同必看（所有家長）",
    audienceKey: "common",
    audienceBadge: "🌐 所有家長",
    tag: "高中職地圖",
    title: "認識臺南市的高中職",
    desc: "臺南 37 區行政區互動地圖，一次查詢高中、高職及綜高、五專共 54 校與開設科系，附可收折總覽表（含交通車／住宿／公車）。",
    filename: "tainan-schools.html",
    themeColor: "#123f77"
  },
  {
    id: "career-guide",
    category: "非智能障礙專屬（一般高中職）",
    audienceKey: "non-id",
    audienceBadge: "📘 非智能障礙",
    tag: "高中職群",
    title: "高中職群介紹",
    desc: "用圖卡認識普通型高中、技高 15 群科與綜合型高中的學習特色，幫孩子找方向。",
    filename: "career-guide.html",
    themeColor: "#256ec7"
  },
  {
    id: "south-5year-colleges",
    category: "非智能障礙專屬（一般高中職）",
    audienceKey: "non-id",
    audienceBadge: "📘 非智能障礙",
    tag: "五專地圖",
    title: "認識全國五專學校",
    desc: "全國 41 所五專台灣互動地圖，依北中南東與科系大群篩選，附五專報名萬用時程表與可收折總覽表。",
    filename: "south-5year-colleges.html",
    themeColor: "#256ec7"
  },
  {
    id: "placement-application-guide",
    category: "非智能障礙專屬（一般高中職）",
    audienceKey: "non-id",
    audienceBadge: "📘 非智能障礙",
    tag: "報名懶人包",
    title: "其他障礙報名表填寫指南",
    desc: "帶家長核對基本資料、整理在校表現與生涯轉銜資料，並依步驟完成志願序。",
    filename: "placement-application-guide.html",
    themeColor: "#256ec7"
  },
  {
    id: "general-admission",
    category: "非智能障礙專屬（一般高中職）",
    audienceKey: "non-id",
    audienceBadge: "📘 一般免試（教務處）",
    tag: "108分積分",
    title: "臺南區一般免試入學（教務處管道）",
    desc: "看懂國中原班試選填表的 108 分計算、志願序配分（12→7）、會考 A/B/C 級制換算與預估最低積分（不適用適性安置）。",
    filename: "general-admission.html",
    themeColor: "#256ec7"
  },
  {
    id: "vocational-program",
    category: "智能障礙專屬（綜合職能科）",
    audienceKey: "id",
    audienceBadge: "🟠 智能障礙",
    tag: "綜合職能科",
    title: "認識綜合職能科",
    desc: "看懂臺南 7 校互動地圖、三年課表節奏、實習安全與職輔員支持、學期費用與出路。",
    filename: "vocational-program.html",
    themeColor: "#f59e0b"
  },
  {
    id: "ability-assessment-guide",
    category: "智能障礙專屬（綜合職能科）",
    audienceKey: "id",
    audienceBadge: "🟠 智能障礙",
    tag: "能力評估",
    title: "綜合職能科能力評估指南",
    desc: "掌握 116 學年度評估時程、切截點分流、紙筆與操作四站範例，內附 8 年考古題電子講義與互動題庫。",
    filename: "ability-assessment-guide.html",
    themeColor: "#f59e0b"
  }
];
