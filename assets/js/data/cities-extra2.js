/* Province-coverage city guides: one representative city for each remaining
   provincial-level region. Loaded after cities-extra.js. */
(function () {
  "use strict";
  if (!window.HELLO_CHINA_CITIES) return;
  var B = window.HELLO_CHINA_CITY_BLURBS || {
    view: { en: "A viewpoint with sweeping views." },
    landmark: { en: "A landmark that tells the city's story." },
    culture: { en: "A cultural stop with local history and art." },
    nature: { en: "A green escape with walking paths and open views." },
    oldtown: { en: "Historic lanes with snacks, shops and old facades." },
    food: { en: "A lively market for local specialties." },
    family: { en: "A fun family stop with plenty to do." },
    beach: { en: "A sandy escape for sea views and seafood." },
    water: { en: "A waterfront spot for a slow walk." }
  };

  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja || zh, ko: ko || en, fr: en, de: en, ru: en, ar: en };
  }

  var cities = [
    {
      id: "tianjin", zh: "天津",
      name: L("Tianjin", "Tianjín", "天津", "톈진", "Tianjin", "Tianjin", "Тяньцзинь", "تيانجين"),
      tag: L("Harbour heritage", "Herencia portuaria", "港都の歴史", "항구의 유산", "Héritage portuaire", "Hafenerbe", "Портовое наследие", "تراث الميناء"),
      intro: L(
        "A port city of European streets, river views and a giant Ferris wheel.",
        "Una ciudad portuaria de calles europeas, vistas al río y una enorme noria.",
        "ヨーロッパ風の街並み、川の眺め、巨大な観覧車がある港町です。",
        "유럽풍 거리와 강 전망, 거대한 관람차가 있는 항구 도시입니다.",
        "Une ville portuaire aux rues européennes, avec vues sur le fleuve et une immense grande roue.",
        "Eine Hafenstadt mit europäischen Straßen, Flussblicken und einem riesigen Riesenrad.",
        "Портовый город с европейскими улицами, видами на реку и гигантским колесом обозрения.",
        "مدينة ميناء تضم شوارع أوروبية وإطلالات على النهر وعجلة مشاهدة عملاقة."
      ),
      kind: "skyline", palette: "dawn",
      attractions: [
        { id: "tianjin-eye", zh: "天津之眼", name: N("Tianjin Eye", "天津之眼", "天津の目", "톈진의 눈"), kind: "skyline", palette: "dusk", hours: 2, ticket: "¥70", blurb: B.view },
        { id: "italian-style-town", zh: "意式风情区", name: N("Italian Style Town", "意式风情区", "イタリア風情区", "이탈리아 풍정구"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "five-great-avenues", zh: "五大道", name: N("Five Great Avenues", "五大道", "五大道", "우다다오"), kind: "lanes", palette: "mist", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "tianjin-eye", hours: 2, transport: "taxi" }, { id: "italian-style-town", hours: 2, transport: "walk" }] },
        { stops: [{ id: "five-great-avenues", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "The Ritz-Carlton Tianjin", zh: "天津丽思卡尔顿", area: "Heping", areaZh: "和平", stars: 5, price: "¥1,200", tags: ["foreign", "metro"] },
        { name: "Shangri-La Tianjin", zh: "天津香格里拉", area: "Hedong", areaZh: "河东", stars: 5, price: "¥900", tags: ["foreign"] }
      ]
    },
    {
      id: "shijiazhuang", zh: "石家庄",
      name: L("Shijiazhuang", "Shijiazhuang", "石家荘", "스자좡", "Shijiazhuang", "Shijiazhuang", "Шицзячжуан", "شيجياتشوانغ"),
      tag: L("Hebei gateway", "Puerta de Hebei", "河北の玄関口", "허베이의 관문", "Porte du Hebei", "Tor zu Hebei", "Врата Хэбэя", "بوابة خبي"),
      intro: L(
        "A transport hub with an ancient bridge, a revived old town and a fine provincial museum.",
        "Un nudo de transporte con un puente antiguo, un pueblo histórico recuperado y un excelente museo provincial.",
        "古い橋、復元された古鎮、優れた省立博物館がある交通の要衝です。",
        "고대 다리와 복원된 고진, 훌륭한 성립 박물관이 있는 교통 요충지입니다.",
        "Un carrefour de transport avec un pont ancien, une vieille ville restaurée et un beau musée provincial.",
        "Ein Verkehrsknoten mit alter Brücke, wiederbelebtem Altstadtviertel und einem feinen Provinzmuseum.",
        "Транспортный узел со старинным мостом, восстановленным старым городом и хорошим провинциальным музеем.",
        "مركز مواصلات يضم جسرًا قديمًا وبلدة قديمة مرممة ومتحفًا إقليميًا رائعًا."
      ),
      kind: "skyline", palette: "earth",
      attractions: [
        { id: "zhaozhou-bridge", zh: "赵州桥", name: N("Zhaozhou Bridge", "赵州桥", "趙州橋", "자오저우교"), kind: "water", palette: "mist", hours: 2, ticket: "¥40", blurb: B.landmark },
        { id: "zhengding-ancient-city", zh: "正定古城", name: N("Zhengding Ancient City", "正定古城", "正定古城", "정딩 고성"), kind: "wall", palette: "earth", hours: 3, ticket: "Free", blurb: B.oldtown },
        { id: "hebei-museum", zh: "河北博物院", name: N("Hebei Museum", "河北博物院", "河北博物院", "허베이 박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "zhaozhou-bridge", hours: 2, transport: "taxi" }, { id: "zhengding-ancient-city", hours: 3, transport: "taxi" }] },
        { stops: [{ id: "hebei-museum", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Hilton Shijiazhuang", zh: "石家庄希尔顿", area: "Chang'an", areaZh: "长安", stars: 5, price: "¥700", tags: ["foreign", "metro"] },
        { name: "InterContinental Shijiazhuang", zh: "石家庄洲际", area: "Yuhua", areaZh: "裕华", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "datong", zh: "大同",
      name: L("Datong", "Datong", "大同", "다퉁", "Datong", "Datong", "Датун", "داتونغ"),
      tag: L("Grottoes and temples", "Grutas y templos", "石窟と寺院", "석굴과 사찰", "Grottes et temples", "Grotten und Tempel", "Гроты и храмы", "كهوف ومعابد"),
      intro: L(
        "A northern Shanxi city of Buddhist cave art, cliffside temples and a rebuilt Ming wall.",
        "Una ciudad del norte de Shanxi con arte budista en cuevas, templos en acantilados y una muralla Ming reconstruida.",
        "仏教石窟、崖の寺、復元された明の城壁がある山西省北部の街です。",
        "불교 석굴과 절벽 사찰, 복원된 명나라 성벽이 있는 산시성 북부 도시입니다.",
        "Une ville du nord du Shanxi avec des grottes bouddhiques, des temples à flanc de falaise et une muraille Ming reconstruite.",
        "Eine Stadt im Norden Shanxis mit buddhistischen Grotten, Felsentempeln und rekonstruierter Ming-Mauer.",
        "Город на севере Шаньси с буддийскими гротами, храмами в скалах и восстановленной стеной Мин.",
        "مدينة في شمال شانشي تضم فنًا بوذيًا في الكهوف ومعابد على المنحدرات وسور مينغ أعيد بناؤه."
      ),
      kind: "palace", palette: "earth",
      attractions: [
        { id: "yungang-grottoes", zh: "云冈石窟", name: N("Yungang Grottoes", "云冈石窟", "雲崗石窟", "윈강 석굴"), kind: "terraces", palette: "earth", hours: 3, ticket: "¥120", blurb: B.culture },
        { id: "hanging-temple", zh: "悬空寺", name: N("Hanging Temple", "悬空寺", "懸空寺", "현공사"), kind: "palace", palette: "mist", hours: 3, ticket: "¥115", blurb: B.landmark },
        { id: "datong-city-wall", zh: "大同古城墙", name: N("Datong Ancient City Wall", "大同古城墙", "大同古城壁", "다퉁 고성벽"), kind: "wall", palette: "earth", hours: 2, ticket: "Free", blurb: B.landmark }
      ],
      route: [
        { stops: [{ id: "yungang-grottoes", hours: 3, transport: "taxi" }, { id: "datong-city-wall", hours: 2, transport: "walk" }] },
        { stops: [{ id: "hanging-temple", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Datong Yunzhong Hotel", zh: "大同云冈大酒店", area: "Pingcheng", areaZh: "平城", stars: 5, price: "¥600", tags: ["foreign"] },
        { name: "Jinjiang Inn Datong", zh: "大同锦江之星", area: "Pingcheng", areaZh: "平城", stars: 3, price: "¥300", tags: ["foreign"] }
      ]
    },
    {
      id: "hohhot", zh: "呼和浩特",
      name: L("Hohhot", "Hohhot", "フフホト", "후허하오터", "Hohhot", "Hohhot", "Хух-Хото", "هوهوت"),
      tag: L("Grassland gateway", "Puerta de la estepa", "草原の玄関口", "초원의 관문", "Porte des steppes", "Tor zur Steppe", "Врата степей", "بوابة السهوب"),
      intro: L(
        "A Mongolian cultural hub with temples, museums and grasslands beyond the city.",
        "Un centro cultural mongol con templos, museos y estepas más allá de la ciudad.",
        "寺院、博物館、市街の先に広がる草原があるモンゴル文化の拠点です。",
        "사원과 박물관, 도시 밖 초원이 있는 몽골 문화의 중심지입니다.",
        "Un centre culturel mongol avec temples, musées et steppes aux portes de la ville.",
        "Ein mongolisches Kulturzentrum mit Tempeln, Museen und Steppen vor der Stadt.",
        "Монгольский культурный центр с храмами, музеями и степями за городом.",
        "مركز ثقافي منغولي يضم معابد ومتاحف وسهوبًا خارج المدينة."
      ),
      kind: "terraces", palette: "jade",
      attractions: [
        { id: "dazhao-temple", zh: "大召寺", name: N("Dazhao Temple", "大召寺", "大召寺", "다자오사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥35", blurb: B.culture },
        { id: "inner-mongolia-museum", zh: "内蒙古博物院", name: N("Inner Mongolia Museum", "内蒙古博物院", "内モンゴル博物院", "내몽골 박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "huitengxile-grassland", zh: "辉腾锡勒草原", name: N("Huitengxile Grassland", "辉腾锡勒草原", "フイトンシレ草原", "후이텅시러 초원"), kind: "terraces", palette: "jade", hours: 4, ticket: "¥60", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "dazhao-temple", hours: 2, transport: "walk" }, { id: "inner-mongolia-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "huitengxile-grassland", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Hohhot", zh: "呼和浩特香格里拉", area: "Xincheng", areaZh: "新城", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Wanda Vista Hohhot", zh: "呼和浩特万达文华", area: "Yuquan", areaZh: "玉泉", stars: 5, price: "¥650", tags: ["foreign"] }
      ]
    },
    {
      id: "dalian", zh: "大连",
      name: L("Dalian", "Dalian", "大連", "다롄", "Dalian", "Dalian", "Далянь", "داليان"),
      tag: L("Coastal charm", "Encanto costero", "海辺の魅力", "해안의 매력", "Charme côtier", "Küstencharme", "Морское очарование", "سحر ساحلي"),
      intro: L(
        "A breezy port city of squares, seafood and rocky coves on the Yellow Sea.",
        "Una ciudad portuaria con brisa, plazas, marisco y calas rocosas en el mar Amarillo.",
        "広場、海鮮、黄海の岩場の入り江がある風通しの良い港町です。",
        "광장과 해산물, 황해의 바위 해안이 있는 시원한 항구 도시입니다.",
        "Une ville portuaire ventée avec des places, des fruits de mer et des criques rocheuses sur la mer Jaune.",
        "Eine luftige Hafenstadt mit Plätzen, Meeresfrüchten und felsigen Buchten am Gelben Meer.",
        "Продуваемый портовый город с площадями, морепродуктами и скалистыми бухтами Жёлтого моря.",
        "مدينة ميناء منعشة تضم ساحات ومأكولات بحرية وأخوارًا صخرية على البحر الأصفر."
      ),
      kind: "water", palette: "dawn",
      attractions: [
        { id: "xinghai-square", zh: "星海广场", name: N("Xinghai Square", "星海广场", "星海広場", "싱하이 광장"), kind: "skyline", palette: "dawn", hours: 2, ticket: "Free", blurb: B.landmark },
        { id: "laohutan-ocean-park", zh: "老虎滩海洋公园", name: N("Laohutan Ocean Park", "老虎滩海洋公园", "老虎灘海洋公園", "라오후탄 해양공원"), kind: "water", palette: "jade", hours: 4, ticket: "¥220", blurb: B.family },
        { id: "bangchuidao", zh: "棒棰岛", name: N("Bangchuidao Scenic Area", "棒棰岛", "棒棰島", "방추이도"), kind: "water", palette: "mist", hours: 3, ticket: "¥20", blurb: B.beach }
      ],
      route: [
        { stops: [{ id: "xinghai-square", hours: 2, transport: "taxi" }, { id: "laohutan-ocean-park", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "bangchuidao", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "InterContinental Dalian", zh: "大连洲际", area: "Zhongshan", areaZh: "中山", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Hilton Dalian", zh: "大连希尔顿", area: "Zhongshan", areaZh: "中山", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "changchun", zh: "长春",
      name: L("Changchun", "Changchun", "長春", "창춘", "Changchun", "Changchun", "Чанчунь", "تشانغتشون"),
      tag: L("Film and auto city", "Ciudad del cine y el auto", "映画と自動車の街", "영화와 자동차의 도시", "Ville du cinéma et de l'auto", "Film- und Autostadt", "Город кино и автомобилей", "مدينة السينما والسيارات"),
      intro: L(
        "A wide northern city with film history, palace relics and a huge forest park.",
        "Una amplia ciudad del norte con historia del cine, vestigios de palacio y un enorme parque forestal.",
        "映画の歴史、宮殿遺跡、広大な森林公園がある北国の街です。",
        "영화 역사와 궁전 유적, 거대한 삼림공원이 있는 북부 도시입니다.",
        "Une vaste ville du nord avec une histoire du cinéma, des vestiges de palais et un immense parc forestier.",
        "Eine weite Nordstadt mit Filmgeschichte, Palastresten und einem riesigen Waldpark.",
        "Широкий северный город с историей кино, остатками дворца и огромным лесным парком.",
        "مدينة شمالية واسعة تضم تاريخ سينما وآثار قصر وحديقة غابات ضخمة."
      ),
      kind: "skyline", palette: "mist",
      attractions: [
        { id: "puppet-emperor-palace", zh: "伪满皇宫博物院", name: N("Puppet Emperor's Palace", "伪满皇宫博物院", "偽満皇宮博物院", "위만황궁 박물원"), kind: "palace", palette: "earth", hours: 3, ticket: "¥70", blurb: B.culture },
        { id: "jingyuetan", zh: "净月潭", name: N("Jingyuetan Park", "净月潭", "浄月潭", "징웨탄"), kind: "lake", palette: "jade", hours: 3, ticket: "¥30", blurb: B.nature },
        { id: "changchun-film-museum", zh: "长影旧址博物馆", name: N("Changchun Film Museum", "长影旧址博物馆", "長影旧址博物館", "창춘 영화박물관"), kind: "skyline", palette: "dusk", hours: 2, ticket: "¥90", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "puppet-emperor-palace", hours: 3, transport: "taxi" }, { id: "changchun-film-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "jingyuetan", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Changchun", zh: "长春香格里拉", area: "Chaoyang", areaZh: "朝阳", stars: 5, price: "¥700", tags: ["foreign", "metro"] },
        { name: "Hyatt Regency Changchun", zh: "长春凯悦", area: "Nanguan", areaZh: "南关", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "harbin", zh: "哈尔滨",
      name: L("Harbin", "Harbin", "ハルビン", "하얼빈", "Harbin", "Harbin", "Харбин", "هاربين"),
      tag: L("Ice city", "Ciudad del hielo", "氷の街", "얼음 도시", "Ville de glace", "Eisstadt", "Ледяной город", "مدينة الجليد"),
      intro: L(
        "A winter city of ice sculptures, onion domes and Russian-influenced streets.",
        "Una ciudad invernal de esculturas de hielo, cúpulas bulbosas y calles de influencia rusa.",
        "氷の彫刻、玉ねぎ屋根、ロシアの影響が残る街並みがある冬の都市です。",
        "얼음 조각과 양파 모양 지붕, 러시아풍 거리가 있는 겨울 도시입니다.",
        "Une ville d'hiver avec sculptures de glace, coupoles et rues d'influence russe.",
        "Eine Winterstadt mit Eisskulpturen, Zwiebelkuppeln und russisch geprägten Straßen.",
        "Зимний город с ледяными скульптурами, куполами и улицами с русским влиянием.",
        "مدينة شتوية تضم منحوتات جليدية وقبابًا وشوارع ذات تأثير روسي."
      ),
      kind: "skyline", palette: "night",
      attractions: [
        { id: "saint-sophia", zh: "圣索菲亚大教堂", name: N("Saint Sophia Cathedral", "圣索菲亚大教堂", "聖ソフィア大聖堂", "성 소피아 대성당"), kind: "pagoda", palette: "night", hours: 2, ticket: "¥20", blurb: B.landmark },
        { id: "central-street", zh: "中央大街", name: N("Central Street", "中央大街", "中央大街", "중앙대가"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "ice-snow-world", zh: "冰雪大世界", name: N("Harbin Ice and Snow World", "冰雪大世界", "ハルビン氷雪大世界", "하얼빈 빙설대세계"), kind: "skyline", palette: "night", hours: 4, ticket: "¥330", blurb: B.family }
      ],
      route: [
        { stops: [{ id: "saint-sophia", hours: 2, transport: "walk" }, { id: "central-street", hours: 2, transport: "walk" }] },
        { stops: [{ id: "ice-snow-world", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Harbin", zh: "哈尔滨香格里拉", area: "Daoli", areaZh: "道里", stars: 5, price: "¥900", tags: ["foreign", "metro"] },
        { name: "Sofitel Harbin", zh: "哈尔滨索菲特", area: "Nangang", areaZh: "南岗", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "huangshan", zh: "黄山",
      name: L("Huangshan", "Huangshan", "黄山", "황산", "Huangshan", "Huangshan", "Хуаншань", "هوانغشان"),
      tag: L("Yellow Mountain", "Montaña Amarilla", "黄山", "황산", "Montagne Jaune", "Gelber Berg", "Жёлтая гора", "الجبل الأصفر"),
      intro: L(
        "A mountain gateway of granite peaks, sea-of-cloud views and whitewashed Huizhou villages.",
        "Una puerta de montaña con picos de granito, mares de nubes y aldeas Hui de paredes blancas.",
        "花崗岩の峰、雲海、白壁の徽州古村がある山の入口です。",
        "화강암 봉우리와 운해, 흰 벽의 후이저우 마을이 있는 산악 관문입니다.",
        "Une porte de montagne avec pics de granit, mers de nuages et villages Hui aux murs blancs.",
        "Ein Bergtor mit Granitgipfeln, Wolkenmeeren und weiß getünchten Hui-Dörfern.",
        "Горные врата с гранитными пиками, морями облаков и белыми деревнями Хуэйчжоу.",
        "بوابة جبلية ذات قمم غرانيتية وبحار سحب وقرى هويتشو البيضاء."
      ),
      kind: "terraces", palette: "mist",
      attractions: [
        { id: "mount-huangshan", zh: "黄山风景区", name: N("Mount Huangshan", "黄山风景区", "黄山風景区", "황산 풍경구"), kind: "terraces", palette: "mist", hours: 6, ticket: "¥190", blurb: B.nature },
        { id: "hongcun", zh: "宏村", name: N("Hongcun Village", "宏村", "宏村", "훙춘"), kind: "water", palette: "jade", hours: 3, ticket: "¥104", blurb: B.oldtown },
        { id: "tunxi-old-street", zh: "屯溪老街", name: N("Tunxi Old Street", "屯溪老街", "屯渓老街", "툰시 옛거리"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "mount-huangshan", hours: 6, transport: "taxi" }] },
        { stops: [{ id: "hongcun", hours: 3, transport: "taxi" }, { id: "tunxi-old-street", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Crowne Plaza Huangshan", zh: "黄山皇冠假日", area: "Tunxi", areaZh: "屯溪", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Banyan Tree Huangshan", zh: "黄山悦榕庄", area: "Yixian", areaZh: "黟县", stars: 5, price: "¥1,800", tags: ["foreign"] }
      ]
    },
    {
      id: "xiamen", zh: "厦门",
      name: L("Xiamen", "Xiamen", "アモイ", "샤먼", "Xiamen", "Xiamen", "Сямынь", "شيامن"),
      tag: L("Island city", "Ciudad isla", "島の街", "섬 도시", "Ville insulaire", "Inselstadt", "Островной город", "مدينة الجزيرة"),
      intro: L(
        "A subtropical port city of island walks, temple incense and seaside cafés.",
        "Una ciudad portuaria subtropical con paseos insulares, incienso de templos y cafés junto al mar.",
        "島の散策、寺院の香り、海辺のカフェがある亜熱帯の港町です。",
        "섬 산책과 사찰 향, 해변 카페가 있는 아열대 항구 도시입니다.",
        "Une ville portuaire subtropicale avec promenades insulaires, encens de temples et cafés en bord de mer.",
        "Eine subtropische Hafenstadt mit Inselwegen, Tempelweihrauch und Cafés am Meer.",
        "Субтропический портовый город с островными прогулками, храмовым ладаном и кафе у моря.",
        "مدينة ميناء شبه استوائية تضم مسارات جزيرة وبخور معابد ومقاهي ساحلية."
      ),
      kind: "water", palette: "jade",
      attractions: [
        { id: "gulangyu", zh: "鼓浪屿", name: N("Gulangyu Island", "鼓浪屿", "鼓浪嶼", "구랑위"), kind: "water", palette: "jade", hours: 4, ticket: "¥35 ferry", blurb: B.oldtown },
        { id: "nanputuo-temple", zh: "南普陀寺", name: N("Nanputuo Temple", "南普陀寺", "南普陀寺", "난푸투오사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "xiamen-botanical-garden", zh: "厦门植物园", name: N("Xiamen Botanical Garden", "厦门植物园", "厦門植物園", "샤먼 식물원"), kind: "garden", palette: "jade", hours: 3, ticket: "¥30", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "gulangyu", hours: 4, transport: "walk" }] },
        { stops: [{ id: "nanputuo-temple", hours: 2, transport: "taxi" }, { id: "xiamen-botanical-garden", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Conrad Xiamen", zh: "厦门康莱德", area: "Siming", areaZh: "思明", stars: 5, price: "¥1,200", tags: ["foreign"] },
        { name: "Marco Polo Xiamen", zh: "厦门马哥孛罗", area: "Siming", areaZh: "思明", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "jingdezhen", zh: "景德镇",
      name: L("Jingdezhen", "Jingdezhen", "景徳鎮", "징더전", "Jingdezhen", "Jingdezhen", "Цзиндэчжэнь", "جينغدتشن"),
      tag: L("Porcelain capital", "Capital de la porcelana", "磁器の都", "도자기 수도", "Capitale de la porcelaine", "Porzellanhauptstadt", "Столица фарфора", "عاصمة الخزف"),
      intro: L(
        "A craft city where kilns, studios and porcelain markets fill the old quarters.",
        "Una ciudad artesanal donde hornos, talleres y mercados de porcelana llenan los barrios antiguos.",
        "窯、工房、磁器市場が旧市街に広がる工芸の街です。",
        "가마와 공방, 도자기 시장이 옛 거리를 채우는 공예 도시입니다.",
        "Une ville artisanale où fours, ateliers et marchés de porcelaine remplissent les vieux quartiers.",
        "Eine Handwerksstadt, in der Brennöfen, Ateliers und Porzellanmärkte die Altstadt füllen.",
        "Город ремёсел, где печи, мастерские и фарфоровые рынки заполняют старые кварталы.",
        "مدينة حرفية تملأ فيها الأفران والورش وأسواق الخزف الأحياء القديمة."
      ),
      kind: "lanes", palette: "earth",
      attractions: [
        { id: "imperial-kiln-museum", zh: "御窑博物馆", name: N("Imperial Kiln Museum", "御窑博物馆", "御窯博物館", "어요 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "¥60", blurb: B.culture },
        { id: "ancient-kiln-museum", zh: "古窑民俗博览区", name: N("Ancient Kiln Folk Museum", "古窑民俗博览区", "古窯民俗博覧区", "고요 민속박물관"), kind: "lanes", palette: "gold", hours: 3, ticket: "¥95", blurb: B.culture },
        { id: "taoxichuan", zh: "陶溪川", name: N("Taoxichuan", "陶溪川", "陶渓川", "타오시촨"), kind: "lanes", palette: "dusk", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "imperial-kiln-museum", hours: 2, transport: "walk" }, { id: "taoxichuan", hours: 2, transport: "walk" }] },
        { stops: [{ id: "ancient-kiln-museum", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Taoxichuan Hotel", zh: "陶溪川酒店", area: "Zhushan", areaZh: "珠山", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Jingdezhen International Hotel", zh: "景德镇国际大酒店", area: "Changjiang", areaZh: "昌江", stars: 5, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "qingdao", zh: "青岛",
      name: L("Qingdao", "Qingdao", "青島", "칭다오", "Qingdao", "Qingdao", "Циндао", "تشينغداو"),
      tag: L("Beer and sea", "Cerveza y mar", "ビールと海", "맥주와 바다", "Bière et mer", "Bier und Meer", "Пиво и море", "بيرة وبحر"),
      intro: L(
        "A former German concession of red roofs, sandy bays and a famous brewery.",
        "Una antigua concesión alemana de tejados rojos, bahías de arena y una famosa cervecería.",
        "赤い屋根、砂浜、有名なビール醸造所がある旧ドイツ租界の街です。",
        "붉은 지붕과 모래 해변, 유명한 맥주 공장이 있는 옛 독일 조계지입니다.",
        "Une ancienne concession allemande aux toits rouges, baies sablonneuses et brasserie célèbre.",
        "Eine ehemalige deutsche Konzession mit roten Dächern, Sandbuchten und berühmter Brauerei.",
        "Бывшая немецкая концессия с красными крышами, песчаными бухтами и знаменитой пивоварней.",
        "امتياز ألماني سابق ذو أسطح حمراء وخيران رملية ومصنع جعة شهير."
      ),
      kind: "skyline", palette: "dawn",
      attractions: [
        { id: "zhanqiao-pier", zh: "栈桥", name: N("Zhanqiao Pier", "栈桥", "桟橋", "잔차오 부두"), kind: "water", palette: "dawn", hours: 2, ticket: "Free", blurb: B.water },
        { id: "badaguan", zh: "八大关", name: N("Badaguan", "八大关", "八大関", "바다관"), kind: "lanes", palette: "mist", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "tsingtao-brewery", zh: "青岛啤酒博物馆", name: N("Tsingtao Brewery Museum", "青岛啤酒博物馆", "青島ビール博物館", "칭다오 맥주박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "¥60", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "zhanqiao-pier", hours: 2, transport: "walk" }, { id: "badaguan", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "tsingtao-brewery", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Shangri-La Qingdao", zh: "青岛香格里拉", area: "Shinan", areaZh: "市南", stars: 5, price: "¥1,000", tags: ["foreign", "metro"] },
        { name: "The St. Regis Qingdao", zh: "青岛瑞吉", area: "Shinan", areaZh: "市南", stars: 5, price: "¥1,500", tags: ["foreign"] }
      ]
    },
    {
      id: "luoyang", zh: "洛阳",
      name: L("Luoyang", "Luoyang", "洛陽", "뤄양", "Luoyang", "Luoyang", "Лоян", "لويانغ"),
      tag: L("Peonies and grottoes", "Peonías y grutas", "牡丹と石窟", "모란과 석굴", "Pivoines et grottes", "Pfingstrosen und Grotten", "Пионы и гроты", "فاوانيا وكهوف"),
      intro: L(
        "An ancient capital of Buddhist caves, peony gardens and a lively old town.",
        "Una antigua capital de cuevas budistas, jardines de peonías y un animado casco antiguo.",
        "仏教石窟、牡丹園、活気ある旧市街がある古都です。",
        "불교 석굴과 모란 정원, 활기찬 옛 거리가 있는 고도입니다.",
        "Une ancienne capitale avec grottes bouddhiques, jardins de pivoines et une vieille ville animée.",
        "Eine alte Hauptstadt mit buddhistischen Grotten, Pfingstrosengärten und lebendiger Altstadt.",
        "Древняя столица с буддийскими гротами, пионовыми садами и оживлённым старым городом.",
        "عاصمة قديمة تضم كهوفًا بوذية وحدائق فاوانيا وبلدة قديمة نابضة."
      ),
      kind: "pagoda", palette: "earth",
      attractions: [
        { id: "longmen-grottoes", zh: "龙门石窟", name: N("Longmen Grottoes", "龙门石窟", "龍門石窟", "룽먼 석굴"), kind: "terraces", palette: "earth", hours: 3, ticket: "¥90", blurb: B.culture },
        { id: "white-horse-temple", zh: "白马寺", name: N("White Horse Temple", "白马寺", "白馬寺", "백마사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥35", blurb: B.culture },
        { id: "luoyang-old-town", zh: "洛阳老城", name: N("Luoyang Old Town", "洛阳老城", "洛陽旧市街", "뤄양 옛 거리"), kind: "lanes", palette: "gold", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "longmen-grottoes", hours: 3, transport: "taxi" }, { id: "luoyang-old-town", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "white-horse-temple", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Holiday Inn Luoyang", zh: "洛阳假日酒店", area: "Xigong", areaZh: "西工", stars: 4, price: "¥500", tags: ["foreign"] },
        { name: "Luoyang Hotel", zh: "洛阳大酒店", area: "Jianxi", areaZh: "涧西", stars: 5, price: "¥600", tags: ["foreign"] }
      ]
    },
    {
      id: "wuhan", zh: "武汉",
      name: L("Wuhan", "Wuhan", "武漢", "우한", "Wuhan", "Wuhan", "Ухань", "ووهان"),
      tag: L("River crossroads", "Cruce de ríos", "川の交差点", "강의 교차로", "Carrefour fluvial", "Flusskreuzung", "Речной перекрёсток", "ملتقى الأنهار"),
      intro: L(
        "A three-town Yangtze city with a famous tower, lakes and a top provincial museum.",
        "Una ciudad del Yangtsé de tres núcleos con una torre famosa, lagos y un excelente museo provincial.",
        "有名な楼閣、湖、優れた省立博物館がある三鎮からなる長江の街です。",
        "유명한 누각과 호수, 뛰어난 성립 박물관이 있는 세 지역으로 된 양쯔강 도시입니다.",
        "Une ville du Yangtsé en trois quartiers avec une tour célèbre, des lacs et un grand musée provincial.",
        "Eine Yangtse-Stadt aus drei Teilen mit berühmtem Turm, Seen und einem Top-Provinzmuseum.",
        "Город на Янцзы из трёх частей со знаменитой башней, озёрами и лучшим провинциальным музеем.",
        "مدينة على نهر اليانغتسي من ثلاثة أحياء تضم برجًا شهيرًا وبحيرات ومتحفًا إقليميًا متميزًا."
      ),
      kind: "skyline", palette: "water",
      attractions: [
        { id: "yellow-crane-tower", zh: "黄鹤楼", name: N("Yellow Crane Tower", "黄鹤楼", "黄鶴楼", "황학루"), kind: "pagoda", palette: "earth", hours: 2, ticket: "¥70", blurb: B.landmark },
        { id: "hubei-museum", zh: "湖北省博物馆", name: N("Hubei Provincial Museum", "湖北省博物馆", "湖北省博物館", "후베이성 박물관"), kind: "palace", palette: "gold", hours: 3, ticket: "Free", blurb: B.culture },
        { id: "east-lake", zh: "东湖", name: N("East Lake", "东湖", "東湖", "둥후"), kind: "lake", palette: "jade", hours: 3, ticket: "Free", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "yellow-crane-tower", hours: 2, transport: "metro" }, { id: "hubei-museum", hours: 3, transport: "metro" }] },
        { stops: [{ id: "east-lake", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Marco Polo Wuhan", zh: "武汉马哥孛罗", area: "Jiang'an", areaZh: "江岸", stars: 5, price: "¥800", tags: ["foreign"] },
        { name: "Shangri-La Wuhan", zh: "武汉香格里拉", area: "Jiang'an", areaZh: "江岸", stars: 5, price: "¥900", tags: ["foreign"] }
      ]
    },
    {
      id: "zhangjiajie", zh: "张家界",
      name: L("Zhangjiajie", "Zhangjiajie", "張家界", "장자제", "Zhangjiajie", "Zhangjiajie", "Чжанцзяцзе", "تشانغجياجيه"),
      tag: L("Avatar mountains", "Montañas de Avatar", "アバターの山", "아바타 산", "Montagnes d'Avatar", "Avatar-Berge", "Горы Аватара", "جبال أفاتار"),
      intro: L(
        "A hiking gateway of sandstone pillars, glass bridges and misty forest trails.",
        "Una puerta de senderismo con pilares de arenisca, puentes de cristal y senderos de bosque entre la niebla.",
        "砂岩の柱、ガラス橋、霧の森のトレイルがあるハイキングの入口です。",
        "사암 기둥과 유리 다리, 안개 숲길이 있는 하이킹 관문입니다.",
        "Une porte de randonnée avec piliers de grès, ponts de verre et sentiers forestiers brumeux.",
        "Ein Wanderziel mit Sandsteinpfeilern, Glasbrücken und nebligen Waldwegen.",
        "Врата для треккинга: песчаниковые столбы, стеклянные мосты и туманные лесные тропы.",
        "بوابة للمشي الجبلي تضم أعمدة حجرية وجسورًا زجاجية ومسارات غابات ضبابية."
      ),
      kind: "terraces", palette: "jade",
      attractions: [
        { id: "zhangjiajie-forest-park", zh: "张家界国家森林公园", name: N("Zhangjiajie National Forest Park", "张家界国家森林公园", "張家界国家森林公園", "장자제 국가삼림공원"), kind: "terraces", palette: "jade", hours: 6, ticket: "¥228", blurb: B.nature },
        { id: "tianmen-mountain", zh: "天门山", name: N("Tianmen Mountain", "天门山", "天門山", "톈먼산"), kind: "terraces", palette: "mist", hours: 4, ticket: "¥278", blurb: B.nature },
        { id: "glass-bridge", zh: "大峡谷玻璃桥", name: N("Grand Canyon Glass Bridge", "大峡谷玻璃桥", "大峡谷ガラス橋", "대협곡 유리다리"), kind: "water", palette: "mist", hours: 3, ticket: "¥219", blurb: B.family }
      ],
      route: [
        { stops: [{ id: "zhangjiajie-forest-park", hours: 6, transport: "taxi" }] },
        { stops: [{ id: "tianmen-mountain", hours: 4, transport: "taxi" }, { id: "glass-bridge", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Crowne Plaza Zhangjiajie", zh: "张家界皇冠假日", area: "Wulingyuan", areaZh: "武陵源", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Pullman Zhangjiajie", zh: "张家界铂尔曼", area: "Yongding", areaZh: "永定", stars: 5, price: "¥600", tags: ["foreign"] }
      ]
    },
    {
      id: "guangzhou", zh: "广州",
      name: L("Guangzhou", "Cantón", "広州", "광저우", "Canton", "Guangzhou", "Гуанчжоу", "قوانغتشو"),
      tag: L("Canton food and towers", "Comida cantonesa y torres", "広東料理と塔", "광둥 음식과 타워", "Cuisine cantonaise et tours", "Kantonesisches Essen und Türme", "Кантонская кухня и башни", "مطبخ كانتوني وأبراج"),
      intro: L(
        "A southern trading city of dim sum, river walks and a soaring TV tower.",
        "Una ciudad comercial del sur con dim sum, paseos fluviales y una torre de televisión altísima.",
        "点心、川沿いの散歩、そびえ立つテレビ塔がある南方の貿易都市です。",
        "딤섬과 강변 산책, 높이 솟은 TV 타워가 있는 남부 무역 도시입니다.",
        "Une ville commerçante du sud avec dim sum, promenades fluviales et une tour de télévision immense.",
        "Eine südliche Handelsstadt mit Dim Sum, Flusswegen und einem hoch aufragenden Fernsehturm.",
        "Южный торговый город с димсамами, набережными и высокой телебашней.",
        "مدينة تجارية جنوبية تضم ديم سم وممرات نهرية وبرج تلفزيون شاهق."
      ),
      kind: "skyline", palette: "dusk",
      attractions: [
        { id: "canton-tower", zh: "广州塔", name: N("Canton Tower", "广州塔", "広州タワー", "광저우 타워"), kind: "skyline", palette: "dusk", hours: 2, ticket: "¥150", blurb: B.view },
        { id: "chen-clan-hall", zh: "陈家祠", name: N("Chen Clan Ancestral Hall", "陈家祠", "陳家祠", "천가사"), kind: "palace", palette: "gold", hours: 2, ticket: "¥10", blurb: B.culture },
        { id: "shamian-island", zh: "沙面岛", name: N("Shamian Island", "沙面岛", "沙面島", "사몐섬"), kind: "lanes", palette: "mist", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "canton-tower", hours: 2, transport: "metro" }, { id: "shamian-island", hours: 2, transport: "walk" }] },
        { stops: [{ id: "chen-clan-hall", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Four Seasons Guangzhou", zh: "广州四季酒店", area: "Tianhe", areaZh: "天河", stars: 5, price: "¥1,800", tags: ["foreign", "metro"] },
        { name: "White Swan Hotel", zh: "广州白天鹅宾馆", area: "Liwan", areaZh: "荔湾", stars: 5, price: "¥1,200", tags: ["foreign"] }
      ]
    },
    {
      id: "sanya", zh: "三亚",
      name: L("Sanya", "Sanya", "三亜", "싼야", "Sanya", "Sanya", "Санья", "سانيا"),
      tag: L("Tropical beach", "Playa tropical", "熱帯のビーチ", "열대 해변", "Plage tropicale", "Tropischer Strand", "Тропический пляж", "شاطئ استوائي"),
      intro: L(
        "A tropical resort city of warm water, coral islands and palm-lined bays.",
        "Una ciudad turística tropical de aguas cálidas, islas de coral y bahías con palmeras.",
        "温かい海、珊瑚の島、ヤシ並木の湾がある熱帯リゾート都市です。",
        "따뜻한 바다와 산호섬, 야자수 해변이 있는 열대 휴양 도시입니다.",
        "Une ville balnéaire tropicale avec eaux chaudes, îles coralliennes et baies bordées de palmiers.",
        "Eine tropische Ferienstadt mit warmem Wasser, Koralleninseln und palmengesäumten Buchten.",
        "Тропический курорт с тёплой водой, коралловыми островами и пальмовыми бухтами.",
        "مدينة منتجع استوائية بمياه دافئة وجزر مرجانية وخيران تحفها النخيل."
      ),
      kind: "water", palette: "dawn",
      attractions: [
        { id: "yalong-bay", zh: "亚龙湾", name: N("Yalong Bay", "亚龙湾", "亜龍湾", "야룽만"), kind: "water", palette: "dawn", hours: 4, ticket: "Free", blurb: B.beach },
        { id: "wuzhizhou-island", zh: "蜈支洲岛", name: N("Wuzhizhou Island", "蜈支洲岛", "蜈支洲島", "우즈저우섬"), kind: "water", palette: "jade", hours: 5, ticket: "¥144", blurb: B.beach },
        { id: "nanshan", zh: "南山文化旅游区", name: N("Nanshan Cultural Tourism Zone", "南山文化旅游区", "南山文化観光区", "난산 문화관광구"), kind: "pagoda", palette: "gold", hours: 3, ticket: "¥129", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "yalong-bay", hours: 4, transport: "taxi" }, { id: "wuzhizhou-island", hours: 5, transport: "taxi" }] },
        { stops: [{ id: "nanshan", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Atlantis Sanya", zh: "三亚亚特兰蒂斯", area: "Haitang", areaZh: "海棠", stars: 5, price: "¥2,500", tags: ["foreign"] },
        { name: "Shangri-La Sanya", zh: "三亚香格里拉", area: "Jiyang", areaZh: "吉阳", stars: 5, price: "¥1,500", tags: ["foreign"] }
      ]
    },
    {
      id: "chongqing", zh: "重庆",
      name: L("Chongqing", "Chongqing", "重慶", "충칭", "Chongqing", "Chongqing", "Чунцин", "تشونغتشينغ"),
      tag: L("Mountain megacity", "Megaciudad montañosa", "山の大都市", "산악 대도시", "Mégapole montagneuse", "Berg-Megastadt", "Горный мегаполис", "مدينة جبلية عملاقة"),
      intro: L(
        "A vertical Yangtze city of hotpot, neon hillsides and monorails through buildings.",
        "Una ciudad vertical del Yangtsé con hotpot, laderas de neón y monorraíles que atraviesan edificios.",
        "火鍋、ネオンの坂道、建物を抜けるモノレールがある立体的な長江の都市です。",
        "훠궈와 네온 언덕, 건물을 관통하는 모노레일이 있는 입체적인 양쯔강 도시입니다.",
        "Une ville verticale du Yangtsé avec hotpot, collines néon et monorails traversant les immeubles.",
        "Eine vertikale Yangtse-Stadt mit Hotpot, Neonhängen und Monorails durch Gebäude.",
        "Вертикальный город на Янцзы с хого, неоновыми склонами и монорельсом сквозь дома.",
        "مدينة عمودية على نهر اليانغتسي تضم هوت بوت وتلالًا نيونية ومونوريل يعبر المباني."
      ),
      kind: "skyline", palette: "night",
      attractions: [
        { id: "hongya-cave", zh: "洪崖洞", name: N("Hongya Cave", "洪崖洞", "洪崖洞", "훙야둥"), kind: "lanes", palette: "night", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "liziba-monorail", zh: "李子坝轻轨", name: N("Liziba Monorail", "李子坝轻轨", "李子垻モノレール", "리쯔바 모노레일"), kind: "skyline", palette: "dusk", hours: 1, ticket: "¥2", blurb: B.landmark },
        { id: "three-gorges-museum", zh: "三峡博物馆", name: N("Three Gorges Museum", "三峡博物馆", "三峡博物館", "싼샤 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "hongya-cave", hours: 2, transport: "walk" }, { id: "liziba-monorail", hours: 1, transport: "metro" }] },
        { stops: [{ id: "three-gorges-museum", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Niccolo Chongqing", zh: "重庆尼依格罗", area: "Yuzhong", areaZh: "渝中", stars: 5, price: "¥1,500", tags: ["foreign", "metro"] },
        { name: "Glenview ITC Plaza Chongqing", zh: "重庆国贸格兰维", area: "Yuzhong", areaZh: "渝中", stars: 5, price: "¥800", tags: ["foreign"] }
      ]
    },
    {
      id: "guiyang", zh: "贵阳",
      name: L("Guiyang", "Guiyang", "貴陽", "구이양", "Guiyang", "Guiyang", "Гуйян", "قوييانغ"),
      tag: L("Cool plateau city", "Ciudad fresca de meseta", "涼しい高原都市", "서늘한 고원 도시", "Ville fraîche du plateau", "Kühle Plateaustadt", "Прохладный город плато", "مدينة هضبية باردة"),
      intro: L(
        "A summer-cool Guizhou capital with old towers, parks and nearby ancient towns.",
        "Una capital de Guizhou fresca en verano con torres antiguas, parques y pueblos históricos cerca.",
        "古い楼閣、公園、近郊の古鎮がある夏も涼しい貴州の省都です。",
        "옛 누각과 공원, 인근 고진이 있는 여름이 시원한 구이저우 성도입니다.",
        "Une capitale du Guizhou fraîche en été, avec vieilles tours, parcs et villages anciens proches.",
        "Eine im Sommer kühle Hauptstadt Guizhous mit alten Türmen, Parks und nahen Altstädten.",
        "Прохладная летом столица Гуйчжоу со старыми башнями, парками и древними городами рядом.",
        "عاصمة قويتشو الباردة صيفًا، تضم أبراجًا قديمة وحدائق وبلدات قديمة قريبة."
      ),
      kind: "terraces", palette: "jade",
      attractions: [
        { id: "jiaxiu-tower", zh: "甲秀楼", name: N("Jiaxiu Tower", "甲秀楼", "甲秀楼", "자슈루"), kind: "pagoda", palette: "jade", hours: 2, ticket: "Free", blurb: B.landmark },
        { id: "qianling-park", zh: "黔灵山公园", name: N("Qianling Mountain Park", "黔灵山公园", "黔霊山公園", "첸링산 공원"), kind: "terraces", palette: "jade", hours: 3, ticket: "¥5", blurb: B.nature },
        { id: "qingyan-ancient-town", zh: "青岩古镇", name: N("Qingyan Ancient Town", "青岩古镇", "青岩古鎮", "칭옌 고진"), kind: "lanes", palette: "earth", hours: 3, ticket: "¥10", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "jiaxiu-tower", hours: 2, transport: "walk" }, { id: "qianling-park", hours: 3, transport: "taxi" }] },
        { stops: [{ id: "qingyan-ancient-town", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Hyatt Regency Guiyang", zh: "贵阳凯悦", area: "Guanshanhu", areaZh: "观山湖", stars: 5, price: "¥800", tags: ["foreign"] },
        { name: "Sofitel Guiyang Hunter", zh: "贵阳索菲特", area: "Yunyan", areaZh: "云岩", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "dali", zh: "大理",
      name: L("Dali", "Dali", "大理", "다리", "Dali", "Dali", "Дали", "دالي"),
      tag: L("Lake and old town", "Lago y casco antiguo", "湖と古城", "호수와 고성", "Lac et vieille ville", "See und Altstadt", "Озеро и старый город", "بحيرة وبلدة قديمة"),
      intro: L(
        "A laid-back Yunnan city of lake breezes, stone streets and Bai culture.",
        "Una ciudad relajada de Yunnan con brisas del lago, calles de piedra y cultura Bai.",
        "湖の風、石畳、白族文化があるのんびりした雲南の街です。",
        "호수 바람과 돌길, 바이족 문화가 있는 여유로운 윈난의 도시입니다.",
        "Une ville détendue du Yunnan avec brises du lac, rues de pierre et culture Bai.",
        "Eine entspannte Stadt in Yunnan mit Seebrise, Steinstraßen und Bai-Kultur.",
        "Неспешный город Юньнани с озёрным бризом, каменными улицами и культурой бай.",
        "مدينة هادئة في يونان تضم نسيم البحيرة وشوارع حجرية وثقافة باي."
      ),
      kind: "lake", palette: "mist",
      attractions: [
        { id: "erhai-lake", zh: "洱海", name: N("Erhai Lake", "洱海", "洱海", "얼하이호"), kind: "lake", palette: "mist", hours: 4, ticket: "Free", blurb: B.nature },
        { id: "dali-ancient-city", zh: "大理古城", name: N("Dali Ancient City", "大理古城", "大理古城", "다리 고성"), kind: "lanes", palette: "earth", hours: 3, ticket: "Free", blurb: B.oldtown },
        { id: "three-pagodas", zh: "崇圣寺三塔", name: N("Three Pagodas", "崇圣寺三塔", "崇聖寺三塔", "숭성사 삼탑"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥75", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "erhai-lake", hours: 4, transport: "taxi" }, { id: "dali-ancient-city", hours: 3, transport: "walk" }] },
        { stops: [{ id: "three-pagodas", hours: 2, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Hilton Dali", zh: "大理希尔顿", area: "Dali", areaZh: "大理", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Dali Old Town Hotel", zh: "大理古城酒店", area: "Dali", areaZh: "大理", stars: 4, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "lhasa", zh: "拉萨",
      name: L("Lhasa", "Lhasa", "ラサ", "라싸", "Lhassa", "Lhasa", "Лхаса", "لهاسا"),
      tag: L("Highland pilgrimage", "Peregrinación de altura", "高地の巡礼", "고원 순례", "Pèlerinage d'altitude", "Hochland-Pilgerreise", "Высокогорное паломничество", "حج المرتفعات"),
      intro: L(
        "A high-altitude city of palaces, monasteries and pilgrimage streets.",
        "Una ciudad de gran altitud con palacios, monasterios y calles de peregrinación.",
        "宮殿、僧院、巡礼の道がある高地の都市です。",
        "궁전과 수도원, 순례 거리가 있는 고지대 도시입니다.",
        "Une ville d'altitude avec palais, monastères et rues de pèlerinage.",
        "Eine Höhenstadt mit Palästen, Klöstern und Pilgerstraßen.",
        "Высокогорный город с дворцами, монастырями и улицами паломников.",
        "مدينة مرتفعة تضم قصورًا وأديرة وشوارع للحج."
      ),
      kind: "palace", palette: "dawn",
      attractions: [
        { id: "potala-palace", zh: "布达拉宫", name: N("Potala Palace", "布达拉宫", "ポタラ宮", "포탈라궁"), kind: "palace", palette: "dawn", hours: 3, ticket: "¥200", blurb: B.landmark },
        { id: "jokhang-temple", zh: "大昭寺", name: N("Jokhang Temple", "大昭寺", "ジョカン寺", "조캉사"), kind: "pagoda", palette: "gold", hours: 2, ticket: "¥85", blurb: B.culture },
        { id: "barkhor-street", zh: "八廓街", name: N("Barkhor Street", "八廓街", "バルコル街", "바르코르 거리"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "potala-palace", hours: 3, transport: "walk" }, { id: "jokhang-temple", hours: 2, transport: "walk" }] },
        { stops: [{ id: "barkhor-street", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Shangri-La Lhasa", zh: "拉萨香格里拉", area: "Chengguan", areaZh: "城关", stars: 5, price: "¥1,000", tags: ["foreign"] },
        { name: "Songtsam Lhasa Linka", zh: "拉萨松赞林卡", area: "Chengguan", areaZh: "城关", stars: 5, price: "¥1,500", tags: ["foreign"] }
      ]
    },
    {
      id: "dunhuang", zh: "敦煌",
      name: L("Dunhuang", "Dunhuang", "敦煌", "둔황", "Dunhuang", "Dunhuang", "Дуньхуан", "دونهوانغ"),
      tag: L("Desert and caves", "Desierto y cuevas", "砂漠と石窟", "사막과 석굴", "Désert et grottes", "Wüste und Grotten", "Пустыня и гроты", "صحراء وكهوف"),
      intro: L(
        "A Silk Road oasis of Buddhist cave art, sand dunes and night markets.",
        "Un oasis de la Ruta de la Seda con arte budista en cuevas, dunas y mercados nocturnos.",
        "仏教石窟、砂丘、夜市があるシルクロードのオアシスです。",
        "불교 석굴과 모래 언덕, 야시장이 있는 실크로드 오아시스입니다.",
        "Une oasis de la Route de la Soie avec art bouddhique, dunes et marchés nocturnes.",
        "Eine Seidenstraßen-Oase mit buddhistischer Höhlenkunst, Dünen und Nachtmärkten.",
        "Оазис Шёлкового пути с буддийским пещерным искусством, дюнами и ночными рынками.",
        "واحة على طريق الحرير تضم فنًا بوذيًا في الكهوف وكثبانًا وأسواقًا ليلية."
      ),
      kind: "terraces", palette: "earth",
      attractions: [
        { id: "mogao-caves", zh: "莫高窟", name: N("Mogao Caves", "莫高窟", "莫高窟", "막고굴"), kind: "terraces", palette: "earth", hours: 4, ticket: "¥238", blurb: B.culture },
        { id: "mingsha-crescent", zh: "鸣沙山月牙泉", name: N("Mingsha Mountain & Crescent Lake", "鸣沙山月牙泉", "鳴沙山月牙泉", "밍사산 월아천"), kind: "terraces", palette: "gold", hours: 3, ticket: "¥110", blurb: B.nature },
        { id: "shazhou-night-market", zh: "沙洲夜市", name: N("Shazhou Night Market", "沙洲夜市", "沙州夜市", "사저우 야시장"), kind: "lanes", palette: "dusk", hours: 2, ticket: "Free", blurb: B.food }
      ],
      route: [
        { stops: [{ id: "mogao-caves", hours: 4, transport: "taxi" }, { id: "shazhou-night-market", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "mingsha-crescent", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Dunhuang Silk Road Hotel", zh: "敦煌丝路大酒店", area: "Shazhou", areaZh: "沙州", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Dunhuang International Hotel", zh: "敦煌国际大酒店", area: "Shazhou", areaZh: "沙州", stars: 5, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "xining", zh: "西宁",
      name: L("Xining", "Xining", "西寧", "시닝", "Xining", "Xining", "Синин", "شينينغ"),
      tag: L("Qinghai Lake gateway", "Puerta del lago Qinghai", "青海湖の玄関口", "칭하이호 관문", "Porte du lac Qinghai", "Tor zum Qinghai-See", "Врата озера Цинхай", "بوابة بحيرة تشينغهاي"),
      intro: L(
        "A highland gateway of Tibetan monasteries, markets and trips to China's largest lake.",
        "Una puerta de altura con monasterios tibetanos, mercados y excursiones al mayor lago de China.",
        "チベット寺院、市場、中国最大の湖への旅の拠点です。",
        "티베트 사원과 시장, 중국 최대 호수 여행의 관문입니다.",
        "Une porte d'altitude avec monastères tibétains, marchés et excursions vers le plus grand lac de Chine.",
        "Ein Hochlandtor mit tibetischen Klöstern, Märkten und Ausflügen zum größten See Chinas.",
        "Высокогорные врата с тибетскими монастырями, рынками и поездками к крупнейшему озеру Китая.",
        "بوابة مرتفعة تضم أديرة تبتية وأسواقًا ورحلات إلى أكبر بحيرة في الصين."
      ),
      kind: "terraces", palette: "jade",
      attractions: [
        { id: "kumbum-monastery", zh: "塔尔寺", name: N("Kumbum Monastery", "塔尔寺", "クンブム寺", "쿰붐사"), kind: "pagoda", palette: "gold", hours: 3, ticket: "¥70", blurb: B.culture },
        { id: "qinghai-lake", zh: "青海湖", name: N("Qinghai Lake", "青海湖", "青海湖", "칭하이호"), kind: "lake", palette: "jade", hours: 5, ticket: "¥100", blurb: B.nature },
        { id: "dongguan-mosque", zh: "东关清真大寺", name: N("Dongguan Mosque", "东关清真大寺", "東関清真大寺", "둥관 청진사"), kind: "palace", palette: "jade", hours: 2, ticket: "¥25", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "kumbum-monastery", hours: 3, transport: "taxi" }, { id: "dongguan-mosque", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "qinghai-lake", hours: 5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Sofitel Xining", zh: "西宁索菲特", area: "Chengxi", areaZh: "城西", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Xining Hotel", zh: "西宁大厦", area: "Chengdong", areaZh: "城东", stars: 4, price: "¥400", tags: ["foreign"] }
      ]
    },
    {
      id: "yinchuan", zh: "银川",
      name: L("Yinchuan", "Yinchuan", "銀川", "인촨", "Yinchuan", "Yinchuan", "Иньчуань", "ينتشوان"),
      tag: L("Desert and dynasties", "Desierto y dinastías", "砂漠と王朝", "사막과 왕조", "Désert et dynasties", "Wüste und Dynastien", "Пустыня и династии", "صحراء وسلالات"),
      intro: L(
        "A Ningxia capital of Western Xia tombs, film sets and Helan Mountain art.",
        "Una capital de Ningxia con tumbas Xia occidentales, decorados de cine y arte rupestre de Helan.",
        "西夏陵、映画のロケ地、賀蘭山の岩画がある寧夏の省都です。",
        "서하 왕릉과 영화 세트장, 허란산 암각화가 있는 닝샤 성도입니다.",
        "Une capitale du Ningxia avec tombes Xia occidentales, décors de cinéma et art rupestre du Helan.",
        "Eine Hauptstadt Ningxias mit Westlichen-Xia-Gräbern, Filmsets und Helan-Felskunst.",
        "Столица Нинся с гробницами Западной Ся, киношными декорациями и наскальным искусством Хэланьшаня.",
        "عاصمة نينغشيا تضم مقابر شيا الغربية وديكورات سينمائية وفنون صخور هيلان."
      ),
      kind: "terraces", palette: "earth",
      attractions: [
        { id: "western-xia-tombs", zh: "西夏陵", name: N("Western Xia Imperial Tombs", "西夏陵", "西夏王陵", "서하 왕릉"), kind: "terraces", palette: "earth", hours: 3, ticket: "¥75", blurb: B.culture },
        { id: "zhenbeibao", zh: "镇北堡西部影城", name: N("Zhenbeibao Film Studio", "镇北堡西部影城", "鎮北堡西部影城", "전베이바오 영화촬영장"), kind: "lanes", palette: "earth", hours: 3, ticket: "¥80", blurb: B.culture },
        { id: "helan-rock-art", zh: "贺兰山岩画", name: N("Helan Mountain Rock Art", "贺兰山岩画", "賀蘭山岩画", "허란산 암각화"), kind: "terraces", palette: "mist", hours: 2, ticket: "¥60", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "western-xia-tombs", hours: 3, transport: "taxi" }, { id: "helan-rock-art", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "zhenbeibao", hours: 3, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Wanda Vista Yinchuan", zh: "银川万达嘉华", area: "Jinfeng", areaZh: "金凤", stars: 5, price: "¥700", tags: ["foreign"] },
        { name: "Yinchuan International Hotel", zh: "银川国际酒店", area: "Xingqing", areaZh: "兴庆", stars: 4, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "urumqi", zh: "乌鲁木齐",
      name: L("Urumqi", "Urumqi", "ウルムチ", "우루무치", "Ürümqi", "Urumqi", "Урумчи", "أورومتشي"),
      tag: L("Silk Road gateway", "Puerta de la Ruta de la Seda", "シルクロードの玄関口", "실크로드 관문", "Porte de la Route de la Soie", "Tor zur Seidenstraße", "Врата Шёлкового пути", "بوابة طريق الحرير"),
      intro: L(
        "A far-western hub of bazaars, museums and trips to Tianchi Lake.",
        "Un centro del extremo occidental con bazares, museos y excursiones al lago Tianchi.",
        "バザール、博物館、天池への旅の拠点、中国西部のハブです。",
        "바자르와 박물관, 톈츠호 여행의 관문인 중국 서부 중심지입니다.",
        "Un carrefour de l'extrême ouest avec bazars, musées et excursions au lac Tianchi.",
        "Ein Knotenpunkt im äußersten Westen mit Basaren, Museen und Ausflügen zum Tianchi-See.",
        "Узел на крайнем западе с базарами, музеями и поездками к озеру Тяньчи.",
        "مركز في أقصى الغرب يضم أسواقًا ومتاحف ورحلات إلى بحيرة تيانشي."
      ),
      kind: "skyline", palette: "earth",
      attractions: [
        { id: "tianchi-lake", zh: "天山天池", name: N("Tianchi Lake", "天山天池", "天山天池", "톈산 톈츠"), kind: "lake", palette: "jade", hours: 5, ticket: "¥155", blurb: B.nature },
        { id: "xinjiang-museum", zh: "新疆博物馆", name: N("Xinjiang Museum", "新疆博物馆", "新疆博物館", "신장 박물관"), kind: "palace", palette: "earth", hours: 2, ticket: "Free", blurb: B.culture },
        { id: "grand-bazaar", zh: "国际大巴扎", name: N("Grand Bazaar", "国际大巴扎", "国際大巴扎", "국제 대바자르"), kind: "lanes", palette: "gold", hours: 2, ticket: "Free", blurb: B.food }
      ],
      route: [
        { stops: [{ id: "xinjiang-museum", hours: 2, transport: "taxi" }, { id: "grand-bazaar", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "tianchi-lake", hours: 5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Conrad Urumqi", zh: "乌鲁木齐康莱德", area: "Tianshan", areaZh: "天山", stars: 5, price: "¥1,000", tags: ["foreign"] },
        { name: "Sheraton Urumqi", zh: "乌鲁木齐喜来登", area: "Saybagh", areaZh: "沙依巴克", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    }
  ];

  window.HELLO_CHINA_CITIES.cities.push.apply(window.HELLO_CHINA_CITIES.cities, cities);
})();
