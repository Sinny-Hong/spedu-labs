// 南區五專聯合免試入學（115 學年度，含嘉義、臺南、高雄、屏東、臺東、澎湖共 18 校）
// 另附註「台南應用科技大學」七年一貫制（非五專聯免管道，僅供家長一併參考）
// 資料來源：115 學年度全國五專聯合免試入學招生委員會（jctv.ntut.edu.tw）、115 學年度五專進路指南
// transport（交通車／住宿／公車）欄位目前為 null（前台顯示「從缺」），後續查核完畢可直接補上文字說明
window.SOUTH_5YEAR_COLLEGES = [
  // ==================== 嘉義市／縣（1 校） ====================
  {
    id: "jc-cjc",
    code: "610",
    name: "崇仁醫護管理專科學校",
    shortName: "崇仁醫專",
    region: "嘉義",
    areaLabel: "嘉義市／大林鎮",
    address: "嘉義縣大林鎮湖北里大湖 1-10 號（另有嘉義校區）",
    phone: "05-2658880 #214",
    ownership: "私立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容", "外語餐旅商管"],
    departments: [
      "護理科（大林校區）",
      "美容保健科（嘉義校區）",
      "健康長照管理科（嘉義校區）",
      "醫療商務外語科（大林校區）",
      "餐飲管理科（嘉義校區）"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.cjc.edu.tw/"
  },

  // ==================== 臺南市（5 校聯免 ＋ 1 校七年一貫） ====================
  {
    id: "jc-ntin",
    code: "502",
    name: "國立臺南護理專科學校",
    shortName: "臺南護專",
    region: "臺南",
    areaLabel: "臺南市中西區",
    address: "臺南市中西區民族路二段 78 號",
    phone: "06-2110648",
    ownership: "國立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容"],
    departments: [
      "護理科",
      "化妝品應用科",
      "老人服務事業科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.ntin.edu.tw/"
  },
  {
    id: "jc-stust",
    code: "202",
    name: "南臺科技大學",
    shortName: "南臺科大",
    region: "臺南",
    areaLabel: "臺南市永康區",
    address: "臺南市永康區南台街 1 號",
    phone: "06-2533131 #2120~2122",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["工程資訊"],
    departments: [
      "化學工程與材料工程科",
      "半導體與光電工程科",
      "資訊工程科",
      "電子工程科",
      "電機工程科",
      "機械工程科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.stust.edu.tw/"
  },
  {
    id: "jc-cnu",
    code: "204",
    name: "嘉南藥理大學",
    shortName: "嘉南藥理",
    region: "臺南",
    areaLabel: "臺南市仁德區",
    address: "臺南市仁德區二仁路一段 60 號",
    phone: "06-2664911 #1806",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "工程資訊", "照顧幼保美容"],
    departments: [
      "食藥產業暨檢測科技科",
      "環境工程與科學科",
      "職業安全衛生科",
      "藥粧生技產業科",
      "公共安全及消防科",
      "智慧網路應用科",
      "食品科技科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.cnu.edu.tw/"
  },
  {
    id: "jc-hwai",
    code: "225",
    name: "中華醫事科技大學",
    shortName: "中華醫大",
    region: "臺南",
    areaLabel: "臺南市仁德區",
    address: "臺南市仁德區文華一街 89 號",
    phone: "06-2674567 #251",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容"],
    departments: [
      "護理科",
      "醫學檢驗生物技術科",
      "視光科",
      "製藥工程科",
      "生物醫學及美容保健科",
      "職業安全衛生科",
      "智慧健康與高齡福祉事業管理科",
      "寵物照護與美容科",
      "食品營養科",
      "幼兒保育科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.hwai.edu.tw/"
  },
  {
    id: "jc-mhchcm",
    code: "607",
    name: "敏惠醫護管理專科學校",
    shortName: "敏惠醫專",
    region: "臺南",
    areaLabel: "臺南市柳營區",
    address: "臺南市柳營區中山東路二段 1116 號",
    phone: "06-6226111 #116",
    ownership: "私立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容"],
    departments: [
      "護理科",
      "牙體技術科",
      "幼兒保育科",
      "長期照顧與健康促進管理科",
      "美容保健科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.mhchcm.edu.tw/"
  },
  {
    id: "jc-tut",
    code: "七年一貫",
    name: "台南應用科技大學（七年一貫制）",
    shortName: "南應大＊",
    region: "臺南",
    areaLabel: "臺南市永康區",
    address: "臺南市永康區中正路 529 號",
    phone: "06-2532106",
    ownership: "私立",
    schoolType: "七年一貫制（非五專聯免）",
    inJointSouth: false,
    pipelineNote: "單獨招生（七年一貫制，非南區五專聯免）",
    fields: ["藝術設計"],
    departments: [
      "美術系（七年一貫制）",
      "音樂系（七年一貫制）",
      "舞蹈系（七年一貫制）"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.tut.edu.tw/"
  },

  // ==================== 高雄市（7 校） ====================
  {
    id: "jc-nkust",
    code: "105",
    name: "國立高雄科技大學",
    shortName: "高科大",
    region: "高雄",
    areaLabel: "高雄市（建工／楠梓／旗津）",
    address: "高雄市三民區建工路 415 號（含楠梓、旗津校區）",
    phone: "07-6011000 #31137",
    ownership: "國立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["工程資訊"],
    departments: [
      "漁業科技與管理科（楠梓校區）",
      "航海科（旗津校區）",
      "模具工程科（建工校區）",
      "輪機工程科（旗津校區）"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.nkust.edu.tw/"
  },
  {
    id: "jc-nkuht",
    code: "112",
    name: "國立高雄餐旅大學",
    shortName: "高餐大",
    region: "高雄",
    areaLabel: "高雄市小港區",
    address: "高雄市小港區松和路 1 號",
    phone: "07-8060505 #12201",
    ownership: "國立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免（主辦學校）",
    fields: ["外語餐旅商管"],
    departments: [
      "餐飲廚藝科（五專菁英班）"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.nkuht.edu.tw/"
  },
  {
    id: "jc-wzu",
    code: "241",
    name: "文藻外語大學",
    shortName: "文藻外語",
    region: "高雄",
    areaLabel: "高雄市三民區",
    address: "高雄市三民區民族一路 900 號",
    phone: "07-3426031 #3717",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["外語餐旅商管"],
    departments: [
      "日本語文科",
      "西班牙語文科",
      "法國語文科",
      "英國語文科",
      "德國語文科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.wzu.edu.tw/"
  },
  {
    id: "jc-fy",
    code: "207",
    name: "輔英科技大學",
    shortName: "輔英科大",
    region: "高雄",
    areaLabel: "高雄市大寮區",
    address: "高雄市大寮區永芳里進學路 151 號",
    phone: "07-7811151 #2140",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "工程資訊", "外語餐旅商管"],
    departments: [
      "護理科",
      "環境工程與科學科",
      "醫學檢驗生物技術科",
      "應用外語科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.fy.edu.tw/"
  },
  {
    id: "jc-csu",
    code: "211",
    name: "正修科技大學",
    shortName: "正修科大",
    region: "高雄",
    areaLabel: "高雄市鳥松區",
    address: "高雄市鳥松區澄清路 840 號",
    phone: "07-7310203",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["工程資訊"],
    departments: [
      "土木工程科",
      "建築科",
      "資訊工程科",
      "電子工程科",
      "電機工程科",
      "機械工程科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.csu.edu.tw/"
  },
  {
    id: "jc-szmc",
    code: "604",
    name: "樹人醫護管理專科學校",
    shortName: "樹人醫專",
    region: "高雄",
    areaLabel: "高雄市路竹區",
    address: "高雄市路竹區環球路 452 號",
    phone: "07-6979666",
    ownership: "私立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容", "工程資訊", "外語餐旅商管"],
    departments: [
      "護理科",
      "口腔衛生學科",
      "牙體技術科",
      "物理治療科",
      "視光學科",
      "職能治療科",
      "醫學影像暨放射技術科",
      "幼兒保育科",
      "美容保健科",
      "資訊管理科",
      "應用日語科",
      "應用英語科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.szmc.edu.tw/"
  },
  {
    id: "jc-yuhing",
    code: "609",
    name: "育英醫護管理專科學校",
    shortName: "育英醫專",
    region: "高雄",
    areaLabel: "高雄市三民區",
    address: "高雄市三民區大昌二路 420 巷 15 號",
    phone: "07-3811765 #1115",
    ownership: "私立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容"],
    departments: [
      "護理科",
      "化妝品應用與管理科",
      "老人健康服務事業管理科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.yuhing.edu.tw/"
  },

  // ==================== 屏東縣（3 校） ====================
  {
    id: "jc-tajen",
    code: "216",
    name: "大仁科技大學",
    shortName: "大仁科大",
    region: "屏東",
    areaLabel: "屏東縣鹽埔鄉",
    address: "屏東縣鹽埔鄉維新路 20 號",
    phone: "08-7624002 #1530",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容", "藝術設計"],
    departments: [
      "生技製藥技術科",
      "消防安全科",
      "寵物照護暨美容科",
      "多媒體設計科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.tajen.edu.tw/"
  },
  {
    id: "jc-meiho",
    code: "232",
    name: "美和科技大學",
    shortName: "美和科大",
    region: "屏東",
    areaLabel: "屏東縣內埔鄉",
    address: "屏東縣內埔鄉美和村屏光路 23 號",
    phone: "08-7799821 #8188",
    ownership: "私立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容", "外語餐旅商管"],
    departments: [
      "護理科",
      "口腔衛生學科",
      "美容科保健造型設計組",
      "美容科寵物美容設計組",
      "嬰幼兒保育科",
      "食品營養科",
      "餐旅管理科",
      "觀光科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.meiho.edu.tw/"
  },
  {
    id: "jc-tzuhui",
    code: "605",
    name: "慈惠醫護管理專科學校",
    shortName: "慈惠醫專",
    region: "屏東",
    areaLabel: "屏東縣南州鄉",
    address: "屏東縣南州鄉三民路 367 號",
    phone: "08-8647367 #199",
    ownership: "私立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["護理醫事", "照顧幼保美容", "外語餐旅商管", "藝術設計"],
    departments: [
      "護理科",
      "物理治療科",
      "幼兒保育科",
      "美容造型設計科",
      "餐飲管理科",
      "數位媒體創意設計科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.tzuhui.edu.tw/"
  },

  // ==================== 臺東縣（1 校） ====================
  {
    id: "jc-ntc",
    code: "503",
    name: "國立臺東專科學校",
    shortName: "臺東專科",
    region: "臺東",
    areaLabel: "臺東縣臺東市",
    address: "臺東縣臺東市正氣北路 911 號",
    phone: "089-226389 #2141",
    ownership: "國立",
    schoolType: "專科學校",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["外語餐旅商管", "護理醫事"],
    departments: [
      "食品科技科",
      "餐旅管理科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.ntc.edu.tw/"
  },

  // ==================== 澎湖縣（1 校） ====================
  {
    id: "jc-npu",
    code: "109",
    name: "國立澎湖科技大學",
    shortName: "澎湖科大",
    region: "澎湖",
    areaLabel: "澎湖縣馬公市",
    address: "澎湖縣馬公市六合路 300 號",
    phone: "06-9264115 #1161",
    ownership: "國立",
    schoolType: "大學附設五專",
    inJointSouth: true,
    pipelineNote: "南區五專聯免、優免",
    fields: ["工程資訊"],
    departments: [
      "電機科"
    ],
    transport: { schoolBus: null, dorm: null, publicBus: null, note: "" },
    website: "https://www.npu.edu.tw/"
  }
];
