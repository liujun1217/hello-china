/* Additional hotspot cities: Lijiang, Kunming, Changsha, Quanzhou, Pingyao, Zhangye. */
(function () {
  "use strict";
  if (!window.HELLO_CHINA_CITIES) return;
  var B = window.HELLO_CHINA_CITY_BLURBS;
  function L(en, es, ja, ko, fr, de, ru, ar) {
    return { en: en, es: es, ja: ja, ko: ko, fr: fr, de: de, ru: ru, ar: ar };
  }
  function N(en, zh, ja, ko) {
    return { en: en, es: en, ja: ja, ko: ko, fr: en, de: en, ru: en, ar: en };
  }

  window.HELLO_CHINA_CITIES.cities.push.apply(window.HELLO_CHINA_CITIES.cities, [
    {
      id: "lijiang", zh: "丽江",
      name: L("Lijiang", "Lijiang", "麗江", "리장", "Lijiang", "Lijiang", "Лицзян", "ليجيانغ"),
      tag: L("Old town beneath snow mountains", "Casco antiguo bajo montañas nevadas", "雪山のふもとの古い街", "설산 아래의 옛 마을", "Vieille ville au pied des montagnes", "Altstadt unter Schneebergen", "Старый город у снежных гор", "بلدة قديمة تحت الجبال الثلجية"),
      intro: L(
        "Cobbled lanes, Naxi courtyards and the Jade Dragon Snow Mountain make Lijiang a classic Yunnan escape.",
        "Calles empedradas, patios naxi y la montaña Jade Dragon hacen de Lijiang una escapada clásica de Yunnan.",
        "石畳の路地、ナシ族の中庭、玉龍雪山。麗江は雲南を代表する旅先です。",
        "돌길과 나시족 마당, 위룽설산이 어우러진 리장은 윈난의 대표 여행지입니다.",
        "Ruelles pavées, cours naxi et montagne du Dragon de Jade : Lijiang est un classique du Yunnan.",
        "Kopfsteinpflaster, Naxi-Höfe und der Jade-Drachen-Schneeberg machen Lijiang zu einem Yunnan-Klassiker.",
        "Мостовые, дворики народности наси и снежная гора Юйлун делают Лицзян классикой Юньнани.",
        "أزقة مرصوفة وأفنية ناكسي وجبل التنين Jade تجعل ليجيانغ وجهة كلاسيكية في يونان."
      ),
      kind: "lanes", palette: "earth",
      attractions: [
        { id: "lijiang-old-town", zh: "丽江古城", name: N("Lijiang Old Town", "丽江古城", "麗江古城", "리장 고성"), kind: "lanes", palette: "earth", hours: 3, ticket: "Free", blurb: B.oldtown },
        { id: "jade-dragon-mountain", zh: "玉龙雪山", name: N("Jade Dragon Snow Mountain", "玉龙雪山", "玉龍雪山", "위룽설산"), kind: "terraces", palette: "mist", hours: 5, ticket: "¥100", blurb: B.nature },
        { id: "black-dragon-pool", zh: "黑龙潭", name: N("Black Dragon Pool", "黑龙潭", "黒龍潭", "헤이룽탄"), kind: "garden", palette: "jade", hours: 2, ticket: "¥50", blurb: B.garden }
      ],
      route: [
        { stops: [{ id: "lijiang-old-town", hours: 3, transport: "walk" }, { id: "black-dragon-pool", hours: 2, transport: "walk" }] },
        { stops: [{ id: "jade-dragon-mountain", hours: 5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Amandayan", zh: "安缦大研", area: "Old Town", areaZh: "古城", stars: 5, price: "¥4,800", tags: ["foreign"] },
        { name: "InterContinental Lijiang Ancient Town Resort", zh: "丽江古城洲际酒店", area: "Old Town", areaZh: "古城", stars: 5, price: "¥1,600", tags: ["foreign", "metro"] }
      ]
    },
    {
      id: "kunming", zh: "昆明",
      name: L("Kunming", "Kunming", "昆明", "쿤밍", "Kunming", "Kunming", "Куньмин", "كونمينغ"),
      tag: L("Spring city and gateway to Yunnan", "Ciudad de la primavera y puerta de Yunnan", "春の街・雲南の玄関口", "봄의 도시, 윈난의 관문", "Ville du printemps et porte du Yunnan", "Frühlingsstadt und Tor zu Yunnan", "Город вечной весны и ворота Юньнани", "مدينة الربيع وبوابة يونان"),
      intro: L(
        "A mild, green city with a huge lake, dramatic stone forest and easy connections across Yunnan.",
        "Una ciudad verde y templada con un gran lago, un bosque de piedra espectacular y buenas conexiones por Yunnan.",
        "温和な気候の緑の街。大きな湖、石林、そして雲南各地への玄関口です。",
        "온화한 기후의 초록 도시로 큰 호수와 석림, 윈난 각지로 가는 관문입니다.",
        "Une ville verte au climat doux, avec un grand lac, une forêt de pierre et un accès facile au Yunnan.",
        "Eine milde, grüne Stadt mit großem See, spektakulärem Steinwald und guter Anbindung an Yunnan.",
        "Мягкий зелёный город с большим озером, каменным лесом и удобными маршрутами по Юньнани.",
        "مدينة خضراء معتدلة ذات بحيرة كبيرة وغابة حجرية مذهلة وروابط سهلة في يونان."
      ),
      kind: "lake", palette: "jade",
      attractions: [
        { id: "stone-forest", zh: "石林", name: N("Stone Forest", "石林", "石林", "스린"), kind: "terraces", palette: "mist", hours: 4, ticket: "¥130", blurb: B.nature },
        { id: "dianchi-lake", zh: "滇池", name: N("Dianchi Lake", "滇池", "滇池", "뎬츠호"), kind: "water", palette: "dawn", hours: 3, ticket: "Free", blurb: B.water },
        { id: "yunnan-museum", zh: "云南省博物馆", name: N("Yunnan Provincial Museum", "云南省博物馆", "雲南省博物館", "윈난성 박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "dianchi-lake", hours: 3, transport: "taxi" }, { id: "yunnan-museum", hours: 2, transport: "taxi" }] },
        { stops: [{ id: "stone-forest", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "InterContinental Kunming", zh: "昆明洲际酒店", area: "Dianchi", areaZh: "滇池", stars: 5, price: "¥1,200", tags: ["foreign"] },
        { name: "Grand Park Kunming", zh: "昆明君乐酒店", area: "City centre", areaZh: "市中心", stars: 5, price: "¥700", tags: ["foreign", "metro"] }
      ]
    },
    {
      id: "changsha", zh: "长沙",
      name: L("Changsha", "Changsha", "長沙", "창사", "Changsha", "Changsha", "Чанша", "تشانغشا"),
      tag: L("Hunan food, history and river nights", "Comida de Hunan, historia y noches junto al río", "湖南料理と歴史、川辺の夜", "후난 음식과 역사, 강변의 밤", "Cuisine du Hunan, histoire et nuits au bord du fleuve", "Hunan-Küche, Geschichte und Nächte am Fluss", "Кухня Хунани, история и вечера у реки", "مأكولات هونان والتاريخ وأمسيات النهر"),
      intro: L(
        "A lively student city on the Xiang River, famous for spicy food, Yuelu Academy and the Mawangdui treasures.",
        "Una animada ciudad universitaria junto al río Xiang, famosa por su comida picante, la academia Yuelu y los tesoros de Mawangdui.",
        "湘江沿いの活気ある学生街。辛い料理、岳麓書院、馬王堆の宝物で知られます。",
        "샹강변의 활기찬 대학 도시로 매운 음식, 웨루서원, 마왕퇴 유물로 유명합니다.",
        "Une ville étudiante animée au bord de la rivière Xiang, connue pour sa cuisine épicée, l'académie Yuelu et les trésors de Mawangdui.",
        "Eine lebhafte Universitätsstadt am Xiang-Fluss, berühmt für scharfes Essen, die Yuelu-Akademie und die Mawangdui-Schätze.",
        "Живой университетский город на реке Сян, известный острой кухней, академией Юэлу и сокровищами Мавандуй.",
        "مدينة جامعية نابضة على نهر شيانغ، تشتهر بالمأكولات الحارة وأكاديمية يويلو وكنوز ماوانغدوي."
      ),
      kind: "pagoda", palette: "dawn",
      attractions: [
        { id: "yuelu-academy", zh: "岳麓书院", name: N("Yuelu Academy", "岳麓书院", "岳麓書院", "웨루서원"), kind: "garden", palette: "jade", hours: 2, ticket: "¥40", blurb: B.culture },
        { id: "orange-isle", zh: "橘子洲", name: N("Orange Isle", "橘子洲", "橘子洲", "주쯔저우"), kind: "water", palette: "dusk", hours: 2, ticket: "Free", blurb: B.view },
        { id: "hunan-museum", zh: "湖南博物院", name: N("Hunan Museum", "湖南博物院", "湖南博物院", "후난 박물관"), kind: "palace", palette: "gold", hours: 2, ticket: "Free", blurb: B.culture }
      ],
      route: [
        { stops: [{ id: "yuelu-academy", hours: 2, transport: "taxi" }, { id: "orange-isle", hours: 2, transport: "walk" }] },
        { stops: [{ id: "hunan-museum", hours: 2, transport: "metro" }] }
      ],
      hotels: [
        { name: "Niccolo Changsha", zh: "长沙尼依格罗酒店", area: "Wuyi Square", areaZh: "五一广场", stars: 5, price: "¥1,300", tags: ["foreign", "metro"] },
        { name: "Grand Hyatt Changsha", zh: "长沙君悦酒店", area: "Xiangjiang", areaZh: "湘江", stars: 5, price: "¥1,000", tags: ["foreign"] }
      ]
    },
    {
      id: "quanzhou", zh: "泉州",
      name: L("Quanzhou", "Quanzhou", "泉州", "취안저우", "Quanzhou", "Quanzhou", "Цюаньчжоу", "تشيوانتشو"),
      tag: L("UNESCO port city of temples and seafood", "Ciudad portuaria de la UNESCO con templos y marisco", "寺と海の幸の港町・世界遺産", "사찰과 해산물의 항구 도시, 유네스코 유산", "Cité portuaire UNESCO, temples et fruits de mer", "UNESCO-Hafenstadt mit Tempeln und Meeresfrüchten", "Портовый город ЮНЕСКО с храмами и морепродуктами", "مدينة ميناء يونسكو بالمعابد والمأكولات البحرية"),
      intro: L(
        "The starting point of the maritime Silk Road, with ancient temples, red-brick lanes and a superb seafood scene.",
        "El punto de partida de la Ruta Marítima de la Seda, con templos antiguos, callejones de ladrillo rojo y marisco excelente.",
        "海上シルクロードの起点。古い寺、赤レンガの路地、絶品の海の幸があります。",
        "해상 실크로드의 출발점으로 오래된 사찰, 붉은 벽돌 골목, 훌륭한 해산물이 있습니다.",
        "Point de départ de la route maritime de la soie, avec temples anciens, ruelles de brique rouge et excellents fruits de mer.",
        "Ausgangspunkt der Seidenstraße, mit alten Tempeln, rotziegeligen Gassen und hervorragenden Meeresfrüchten.",
        "Начало морского Шёлкового пути: древние храмы, переулки из красного кирпича и отличные морепродукты.",
        "نقطة انطلاق طريق الحرير البحري، بمعابد قديمة وأزقة من الطوب الأحمر ومأكولات بحرية رائعة."
      ),
      kind: "lanes", palette: "gold",
      attractions: [
        { id: "kaiyuan-temple", zh: "开元寺", name: N("Kaiyuan Temple", "开元寺", "開元寺", "카이위안사"), kind: "pagoda", palette: "gold", hours: 1.5, ticket: "Free", blurb: B.culture },
        { id: "west-street", zh: "西街", name: N("West Street", "西街", "西街", "시제"), kind: "lanes", palette: "earth", hours: 2, ticket: "Free", blurb: B.oldtown },
        { id: "luoyang-bridge", zh: "洛阳桥", name: N("Luoyang Bridge", "洛阳桥", "洛陽橋", "뤄양교"), kind: "water", palette: "jade", hours: 1.5, ticket: "Free", blurb: B.landmark }
      ],
      route: [
        { stops: [{ id: "kaiyuan-temple", hours: 1.5, transport: "walk" }, { id: "west-street", hours: 2, transport: "walk" }] },
        { stops: [{ id: "luoyang-bridge", hours: 1.5, transport: "taxi" }] }
      ],
      hotels: [
        { name: "InterContinental Quanzhou", zh: "泉州洲际酒店", area: "Fengze", areaZh: "丰泽", stars: 5, price: "¥900", tags: ["foreign"] },
        { name: "Marco Polo Jinjiang", zh: "晋江马哥孛罗酒店", area: "Jinjiang", areaZh: "晋江", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    },
    {
      id: "pingyao", zh: "平遥",
      name: L("Pingyao", "Pingyao", "平遥", "핑야오", "Pingyao", "Pingyao", "Пинъяо", "بينغياو"),
      tag: L("Walled Ming-Qing banking town", "Ciudad amurallada y bancaria de Ming-Qing", "明代・清代の金融都市", "명·청 시대의 성곽 금융 도시", "Ville bancaire Ming-Qing fortifiée", "Ummauerte Ming-Qing-Bankstadt", "Обнесённый стеной банковский город Мин-Цин", "مدينة مصرفية مسورة من عهد مينغ-تشينغ"),
      intro: L(
        "A complete walled city of grey courtyards, old banks and lantern-lit streets in central Shanxi.",
        "Una ciudad amurallada completa de patios grises, antiguos bancos y calles iluminadas por farolillos en el centro de Shanxi.",
        "灰色の中庭、古い銀行、提灯の街並みが残る、山西省中央の城壁都市です。",
        "회색 마당과 옛 은행, 등불이 켜진 거리가 남아 있는 산시성의 성곽 도시입니다.",
        "Une cité fortifiée complète avec cours grises, anciennes banques et ruelles éclairées de lanternes au centre du Shanxi.",
        "Eine vollständig ummauerte Stadt mit grauen Höfen, alten Banken und laternenbeleuchteten Gassen in Zentral-Shanxi.",
        "Целостный укреплённый город с серыми двориками, старыми банками и улицами с фонарями в центре Шаньси.",
        "مدينة مسورة كاملة ذات أفنية رمادية ومصارف قديمة وأزقة مضاءة بالفوانيس في وسط شانشي."
      ),
      kind: "wall", palette: "earth",
      attractions: [
        { id: "pingyao-wall", zh: "平遥古城墙", name: N("Pingyao City Wall", "平遥古城墙", "平遥古城壁", "핑야오 성벽"), kind: "wall", palette: "earth", hours: 2, ticket: "¥125", blurb: B.landmark },
        { id: "rishengchang", zh: "日升昌票号", name: N("Rishengchang Exchange", "日升昌票号", "日昇昌票号", "르성창 표호"), kind: "palace", palette: "gold", hours: 1.5, ticket: "Included", blurb: B.culture },
        { id: "ming-qing-street", zh: "明清街", name: N("Ming-Qing Street", "明清街", "明清街", "명청 거리"), kind: "lanes", palette: "dusk", hours: 2, ticket: "Free", blurb: B.oldtown }
      ],
      route: [
        { stops: [{ id: "pingyao-wall", hours: 2, transport: "walk" }, { id: "rishengchang", hours: 1.5, transport: "walk" }] },
        { stops: [{ id: "ming-qing-street", hours: 2, transport: "walk" }] }
      ],
      hotels: [
        { name: "Jing's Residence", zh: "平遥锦宅", area: "Old Town", areaZh: "古城", stars: 5, price: "¥1,800", tags: ["foreign"] },
        { name: "Pingyao Yide Hotel", zh: "平遥一得客栈", area: "Old Town", areaZh: "古城", stars: 4, price: "¥500", tags: ["foreign"] }
      ]
    },
    {
      id: "zhangye", zh: "张掖",
      name: L("Zhangye", "Zhangye", "張掖", "장예", "Zhangye", "Zhangye", "Чжанъе", "تشانغيه"),
      tag: L("Rainbow mountains on the Silk Road", "Montañas arcoíris en la Ruta de la Seda", "シルクロードの虹色山地", "실크로드의 무지개 산", "Montagnes arc-en-ciel sur la Route de la Soie", "Regenbogenberge an der Seidenstraße", "Радужные горы на Шёлковом пути", "جبال قوس قزح على طريق الحرير"),
      intro: L(
        "Striped Danxia hills, a giant reclining Buddha and Silk Road passes make Zhangye a dramatic Gansu stop.",
        "Colinas Danxia rayadas, un enorme Buda reclinado y pasos de la Ruta de la Seda hacen de Zhangye una parada espectacular en Gansu.",
        "縞模様の丹霞丘陵、巨大な涅槃仏、シルクロードの関所。甘粛省で印象的な街です。",
        "줄무늬 단샤 언덕과 거대한 열반불, 실크로드 관문이 있는 간쑤성의 인상적인 도시입니다.",
        "Collines Danxia rayées, immense Bouddha couché et cols de la Route de la Soie : Zhangye est une étape spectaculaire du Gansu.",
        "Gestreifte Danxia-Hügel, ein riesiger liegender Buddha und Seidenstraßen-Pässe machen Zhangye zu einem dramatischen Stopp in Gansu.",
        "Полосатые холмы Данься, гигантский лежащий Будда и перевалы Шёлкового пути делают Чжанъе яркой остановкой в Ганьсу.",
        "تلال دانشيا المخططة وبوذا راقد عملاق وممرات طريق الحرير تجعل تشانغيه محطة مميزة في قانسو."
      ),
      kind: "terraces", palette: "gold",
      attractions: [
        { id: "zhangye-danxia", zh: "张掖丹霞", name: N("Zhangye Danxia", "张掖丹霞", "張掖丹霞", "장예 단샤"), kind: "terraces", palette: "gold", hours: 4, ticket: "¥54", blurb: B.nature },
        { id: "giant-buddha-temple", zh: "大佛寺", name: N("Giant Buddha Temple", "大佛寺", "大仏寺", "대불사"), kind: "pagoda", palette: "earth", hours: 2, ticket: "¥40", blurb: B.culture },
        { id: "shandan-horse-ranch", zh: "山丹军马场", name: N("Shandan Horse Ranch", "山丹军马场", "山丹軍馬場", "산단 군마장"), kind: "terraces", palette: "jade", hours: 4, ticket: "¥65", blurb: B.nature }
      ],
      route: [
        { stops: [{ id: "zhangye-danxia", hours: 4, transport: "taxi" }] },
        { stops: [{ id: "giant-buddha-temple", hours: 2, transport: "taxi" }, { id: "shandan-horse-ranch", hours: 4, transport: "taxi" }] }
      ],
      hotels: [
        { name: "Zhangye Hotel", zh: "张掖宾馆", area: "Ganzhou", areaZh: "甘州", stars: 4, price: "¥500", tags: ["foreign"] },
        { name: "Kaiyuan Hotel Zhangye", zh: "张掖开元酒店", area: "Ganzhou", areaZh: "甘州", stars: 5, price: "¥700", tags: ["foreign"] }
      ]
    }
  ]);
})();
