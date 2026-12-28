// 全國五專招生學校清單（115 學年度共 41 校：北部 14、中部 6、南部 17、東部及離島 4）
// 註：崇仁醫護管理專科學校橫跨嘉義市與嘉義縣大林校區；台南應用科大為七年一貫制（非五專免試管道）
// 科系大群（groups）：護理醫事、照顧幼保美容、工程資訊、商管外語、餐旅食品、設計藝術
// transport（交通車／住宿／公車）欄位目前為 null（前台總覽表顯示「從缺」）
window.TAIWAN_5YEAR_COLLEGES = [
  // ==================== 北部（14 校） ====================
  {
    id: "n-cku",
    name: "德育護理健康學院",
    region: "北部",
    county: "基隆市",
    areaLabel: "基隆市中山區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品"],
    departments: ["護理科", "幼兒保育科", "餐旅廚藝管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-ntub",
    name: "國立臺北商業大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市中正區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["商管外語"],
    departments: ["企業管理科", "財政稅務科", "財務金融科", "國際貿易科", "會計與資料科學科", "資訊管理科", "應用外語科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-ntut",
    name: "國立臺北科技大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市大安區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["智慧自動化工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-cust",
    name: "中華科技大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市南港區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["建築科", "航空機械科", "電機與資訊工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-tumt",
    name: "台北海洋科技大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市士林區／新北淡水",
    pipelineNote: "北區五專聯免、優免",
    groups: ["餐旅食品", "設計藝術"],
    departments: ["海洋運動休閒與觀光管理科（士林校區）", "餐飲管理科（士林校區）", "電競數位遊戲與動畫設計科（淡水校區）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-ukn",
    name: "康寧大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市內湖區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "商管外語", "設計藝術"],
    departments: ["護理科", "視光科", "嬰幼兒保育科", "企業管理科", "資訊管理科", "應用外語科", "數位影視動畫科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-tpcu",
    name: "臺北城市科技大學",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市北投區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["商管外語", "工程資訊", "餐旅食品"],
    departments: ["應用外語科", "資訊工程科", "電機工程科", "餐飲事業科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-mkc",
    name: "馬偕醫護管理專科學校",
    region: "北部",
    county: "臺北市",
    areaLabel: "臺北市北投區／新北三芝",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "工程資訊", "餐旅食品"],
    departments: ["護理科（三芝校區）", "生命關懷事業科（三芝校區）", "視光學科（關渡校區）", "化妝品應用與管理科（關渡校區）", "幼兒保育科（三芝校區）", "智慧科技長期照顧科", "人工智慧暨醫療應用科（三芝校區）", "餐飲管理科（關渡校區）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-hdut",
    name: "宏國德霖科技大學",
    region: "北部",
    county: "新北市",
    areaLabel: "新北市土城區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["商管外語", "工程資訊", "餐旅食品", "設計藝術"],
    departments: ["應用外語科", "土木工程科", "資訊工程科", "機械工程科", "餐旅管理科", "室內設計科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-ctcn",
    name: "耕莘健康管理專科學校",
    region: "北部",
    county: "新北市",
    areaLabel: "新北市新店區／宜蘭三星",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品"],
    departments: ["護理科（新店／宜蘭校區）", "口腔衛生與健康照護科（新店校區）", "化妝品應用與管理科（新店校區）", "嬰幼兒保育科（新店校區）", "健康餐旅科（宜蘭校區）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-chihlee",
    name: "致理科技大學",
    region: "北部",
    county: "新北市",
    areaLabel: "新北市板橋區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["商管外語"],
    departments: ["企業管理科", "財務金融科", "國際貿易科", "會計資訊科", "資訊管理科", "應用英語科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-lit",
    name: "黎明技術學院",
    region: "北部",
    county: "新北市",
    areaLabel: "新北市泰山區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["工程資訊", "設計藝術"],
    departments: ["電機工程科", "數位多媒體科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-hsc",
    name: "新生醫護管理專科學校",
    region: "北部",
    county: "桃園市",
    areaLabel: "桃園市龍潭區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "商管外語"],
    departments: ["護理科", "口腔衛生學科", "視光學科", "幼兒保育科", "美容造型科", "醫藥保健商務科", "健康休閒管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "n-lhu",
    name: "龍華科技大學",
    region: "北部",
    county: "桃園市",
    areaLabel: "桃園市龜山區",
    pipelineNote: "北區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["半導體工程科", "電子工程科", "電機工程科", "機械工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },

  // ==================== 中部（6 校） ====================
  {
    id: "c-jente",
    name: "仁德醫護管理專科學校",
    region: "中部",
    county: "苗栗縣",
    areaLabel: "苗栗縣後龍鎮",
    pipelineNote: "中區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "工程資訊", "餐旅食品"],
    departments: ["護理科", "口腔衛生學科", "生命關懷事業科", "生技製藥經營管理科", "復健科", "視光學科", "職業安全衛生與科技廠防災科", "醫事檢驗科", "高齡健康促進科", "人工智慧暨醫療應用科", "餐旅管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "c-nutc",
    name: "國立臺中科技大學",
    region: "中部",
    county: "臺中市",
    areaLabel: "臺中市北區／西區",
    pipelineNote: "中區五專聯免、優免",
    groups: ["護理醫事", "商管外語", "工程資訊", "設計藝術"],
    departments: ["護理科（民生校區）", "企業管理科", "保險金融管理科", "國際貿易與經營科", "會計資訊科", "資訊管理科", "應用日語科", "應用英語科", "資訊工程科", "資訊應用菁英班", "創意商品設計菁英班"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "c-ctust",
    name: "中臺科技大學",
    region: "中部",
    county: "臺中市",
    areaLabel: "臺中市北屯區",
    pipelineNote: "中區五專聯免、優免",
    groups: ["護理醫事"],
    departments: ["醫學影像暨放射科學科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "c-hk",
    name: "弘光科技大學",
    region: "中部",
    county: "臺中市",
    areaLabel: "臺中市沙鹿區",
    pipelineNote: "中區五專聯免、優免",
    groups: ["護理醫事"],
    departments: ["護理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "c-nkut",
    name: "南開科技大學",
    region: "中部",
    county: "南投縣",
    areaLabel: "南投縣草屯鎮",
    pipelineNote: "中區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["自動化工程科", "電機與資訊技術科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "c-nfu",
    name: "國立虎尾科技大學",
    region: "中部",
    county: "雲林縣",
    areaLabel: "雲林縣虎尾鎮",
    pipelineNote: "中區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["資訊工程科", "精密機械工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },

  // ==================== 南部（17 校，含南應大七年一貫制） ====================
  {
    id: "s-cjc",
    name: "崇仁醫護管理專科學校",
    region: "南部",
    county: "嘉義縣",
    areaLabel: "嘉義市／嘉義縣大林鎮",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "商管外語", "餐旅食品"],
    departments: ["護理科（大林校區）", "美容保健科（嘉義校區）", "健康長照管理科（嘉義校區）", "醫療商務外語科（大林校區）", "餐飲管理科（嘉義校區）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-ntin",
    name: "國立臺南護理專科學校",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市中西區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容"],
    departments: ["護理科", "化妝品應用科", "老人服務事業科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-stust",
    name: "南臺科技大學",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市永康區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["化學工程與材料工程科", "半導體與光電工程科", "資訊工程科", "電子工程科", "電機工程科", "機械工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-tut",
    name: "台南應用科技大學（七年一貫制）",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市永康區",
    pipelineNote: "七年一貫制單獨招生（非五專免試）",
    groups: ["設計藝術"],
    departments: ["美術系（七年一貫制）", "音樂系（七年一貫制）", "舞蹈系（七年一貫制）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-cnu",
    name: "嘉南藥理大學",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市仁德區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "工程資訊", "餐旅食品"],
    departments: ["食藥產業暨檢測科技科", "環境工程與科學科", "職業安全衛生科", "藥粧生技產業科", "公共安全及消防科", "智慧網路應用科", "食品科技科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-hwai",
    name: "中華醫事科技大學",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市仁德區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品"],
    departments: ["護理科", "醫學檢驗生物技術科", "視光科", "製藥工程科", "生物醫學及美容保健科", "職業安全衛生科", "智慧健康與高齡福祉事業管理科", "寵物照護與美容科", "食品營養科", "幼兒保育科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-mhchcm",
    name: "敏惠醫護管理專科學校",
    region: "南部",
    county: "臺南市",
    areaLabel: "臺南市柳營區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容"],
    departments: ["護理科", "牙體技術科", "幼兒保育科", "長期照顧與健康促進管理科", "美容保健科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-nkust",
    name: "國立高雄科技大學",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市建工／楠梓／旗津",
    pipelineNote: "南區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["漁業科技與管理科（楠梓校區）", "航海科（旗津校區）", "模具工程科（建工校區）", "輪機工程科（旗津校區）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-nkuht",
    name: "國立高雄餐旅大學",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市小港區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["餐旅食品"],
    departments: ["餐飲廚藝科（五專菁英班）"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-wzu",
    name: "文藻外語大學",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市三民區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["商管外語"],
    departments: ["日本語文科", "西班牙語文科", "法國語文科", "英國語文科", "德國語文科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-fy",
    name: "輔英科技大學",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市大寮區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "工程資訊", "商管外語"],
    departments: ["護理科", "環境工程與科學科", "醫學檢驗生物技術科", "應用外語科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-csu",
    name: "正修科技大學",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市鳥松區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["土木工程科", "建築科", "資訊工程科", "電子工程科", "電機工程科", "機械工程科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-szmc",
    name: "樹人醫護管理專科學校",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市路竹區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "商管外語"],
    departments: ["護理科", "口腔衛生學科", "牙體技術科", "物理治療科", "視光學科", "職能治療科", "醫學影像暨放射技術科", "幼兒保育科", "美容保健科", "資訊管理科", "應用日語科", "應用英語科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-yuhing",
    name: "育英醫護管理專科學校",
    region: "南部",
    county: "高雄市",
    areaLabel: "高雄市三民區",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容"],
    departments: ["護理科", "化妝品應用與管理科", "老人健康服務事業管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-tajen",
    name: "大仁科技大學",
    region: "南部",
    county: "屏東縣",
    areaLabel: "屏東縣鹽埔鄉",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "設計藝術"],
    departments: ["生技製藥技術科", "消防安全科", "寵物照護暨美容科", "多媒體設計科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-meiho",
    name: "美和科技大學",
    region: "南部",
    county: "屏東縣",
    areaLabel: "屏東縣內埔鄉",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品"],
    departments: ["護理科", "口腔衛生學科", "美容科保健造型設計組", "美容科寵物美容設計組", "嬰幼兒保育科", "食品營養科", "餐旅管理科", "觀光科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "s-tzuhui",
    name: "慈惠醫護管理專科學校",
    region: "南部",
    county: "屏東縣",
    areaLabel: "屏東縣南州鄉",
    pipelineNote: "南區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品", "設計藝術"],
    departments: ["護理科", "物理治療科", "幼兒保育科", "美容造型設計科", "餐飲管理科", "數位媒體創意設計科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },

  // ==================== 東部及離島（4 校） ====================
  {
    id: "e-smc",
    name: "聖母醫護管理專科學校",
    region: "東部及離島",
    county: "宜蘭縣",
    areaLabel: "宜蘭縣三星鄉",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事", "照顧幼保美容", "餐旅食品"],
    departments: ["護理科", "牙體技術暨數位應用科", "化妝品應用與管理科", "幼兒保育科", "餐旅與休閒遊憩管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "e-tcu",
    name: "慈濟大學",
    region: "東部及離島",
    county: "花蓮縣",
    areaLabel: "花蓮縣花蓮市",
    pipelineNote: "北區五專聯免、優免",
    groups: ["護理醫事"],
    departments: ["護理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "e-ntc",
    name: "國立臺東專科學校",
    region: "東部及離島",
    county: "臺東縣",
    areaLabel: "臺東縣臺東市",
    pipelineNote: "南區五專聯免、優免",
    groups: ["餐旅食品"],
    departments: ["食品科技科", "餐旅管理科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  },
  {
    id: "e-npu",
    name: "國立澎湖科技大學",
    region: "東部及離島",
    county: "澎湖縣",
    areaLabel: "澎湖縣馬公市",
    pipelineNote: "南區五專聯免、優免",
    groups: ["工程資訊"],
    departments: ["電機科"],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" }
  }
];
