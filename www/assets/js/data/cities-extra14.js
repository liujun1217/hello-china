/* Chongqing expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "chongqing";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "ciqikou", zh: "磁器口古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cq-ciqikou-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Ciqikou Ancient Town", es: "Ciudad Antigua de Ciqikou", ja: "磁器口古鎮", ko: "츠치커우 고진", fr: "Vieille ville de Ciqikou", de: "Altstadt Ciqikou", ru: "Древний город Цыцикоу", ar: "بلدة تسيتشيكو القديمة" },
      blurb: {
        en: "A hillside old town of stone steps, teahouses, temples and snack stalls beside the Jialing River.",
        es: "Una ciudad antigua en una colina con escalones de piedra, casas de té, templos y puestos de aperitivos junto al río Jialing.",
        ja: "嘉陵江沿いの丘にある古鎮。石段、茶館、寺、小吃の屋台が並びます。",
        ko: "자링강 옆 언덕의 옛 마을. 돌계단, 찻집, 사원, 간식 노점이 있습니다.",
        fr: "Une vieille ville à flanc de colline avec escaliers de pierre, maisons de thé, temples et snacks au bord de la Jialing.",
        de: "Eine Altstadt am Hang mit Steintreppen, Teehäusern, Tempeln und Imbissen am Jialing-Fluss.",
        ru: "Старый город на склоне с каменными ступенями, чайными, храмами и закусочными у реки Цзялин.",
        ar: "بلدة قديمة على منحدر بدرجات حجرية ومقاهي شاي ومعابد وأكشاك وجبات خفيفة بجوار نهر جيالينغ."
      }
    },
    {
      id: "yangtze-cableway", zh: "长江索道", kind: "skyline", palette: "dusk", hours: 1, ticket: "¥20", photosPending: true,
      photos: ["/uploads/real/bing-cq-cableway-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Yangtze River Cableway", es: "Teleférico del río Yangtsé", ja: "長江索道", ko: "창장 케이블카", fr: "Téléphérique du Yangtsé", de: "Yangtse-Seilbahn", ru: "Канатная дорога через Янцзы", ar: "تلفريك نهر اليانغتسي" },
      blurb: {
        en: "A vintage cable car across the Yangtze, offering a fast and cinematic view of the two banks.",
        es: "Un teleférico clásico que cruza el Yangtsé, con una vista rápida y cinematográfica de ambas orillas.",
        ja: "長江を渡るレトロなロープウェイ。両岸の景色を短時間で楽しめます。",
        ko: "창장강을 가로지르는 옛 케이블카. 양안의 풍경을 빠르게 감상할 수 있습니다.",
        fr: "Un téléphérique vintage qui traverse le Yangtsé, avec une vue rapide et cinématographique sur les deux rives.",
        de: "Eine historische Seilbahn über den Yangtse mit schnellem, filmischem Blick auf beide Ufer.",
        ru: "Ретро-канатная дорога через Янцзы с быстрым и кинематографичным видом на оба берега.",
        ar: "تلفريك قديم يعبر نهر اليانغتسي، ويوفر إطلالة سريعة وسينمائية على الضفتين."
      }
    },
    {
      id: "eling-no2-factory", zh: "鹅岭二厂", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cq-eling-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Eling No. 2 Factory", es: "Fábrica Eling N.º 2", ja: "鵝嶺二廠", ko: "어링 2공장", fr: "Usine Eling n° 2", de: "Eling-Werk Nr. 2", ru: "Завод Элин № 2", ar: "مصنع إيلينغ رقم 2" },
      blurb: {
        en: "A former printing factory turned creative complex of studios, shops, cafés and rooftop views.",
        es: "Una antigua imprenta convertida en complejo creativo con estudios, tiendas, cafés y vistas desde la azotea.",
        ja: "旧印刷工場を再開発したクリエイティブ施設。スタジオ、店、カフェ、屋上の眺めがあります。",
        ko: "옛 인쇄 공장을 재개발한 창작 단지. 스튜디오, 상점, 카페, 옥상 전망이 있습니다.",
        fr: "Une ancienne imprimerie devenue complexe créatif avec ateliers, boutiques, cafés et vues depuis le toit.",
        de: "Eine ehemalige Druckerei, heute Kreativkomplex mit Ateliers, Läden, Cafés und Dachblick.",
        ru: "Бывшая типография, ставшая творческим комплексом с мастерскими, магазинами, кафе и видом с крыши.",
        ar: "مطبعة سابقة تحولت إلى مجمع إبداعي يضم استوديوهات ومتاجر ومقاهي وإطلالات من السطح."
      }
    },
    {
      id: "jiefangbei", zh: "解放碑", kind: "skyline", palette: "festival", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cq-jiefangbei-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jiefangbei", es: "Jiefangbei", ja: "解放碑", ko: "제팡베이", fr: "Jiefangbei", de: "Jiefangbei", ru: "Цзефанбэй", ar: "جيفانغبي" },
      blurb: {
        en: "Chongqing's central shopping district, centred on the 1940s monument and surrounded by malls and neon.",
        es: "El distrito comercial central de Chongqing, con el monumento de los años 40 rodeado de centros comerciales y neón.",
        ja: "重慶の中心商業地区。1940年代の記念碑を囲むように百貨店とネオンが広がります。",
        ko: "충칭의 중심 상업 지구. 1940년대 기념비를 둘러싸고 쇼핑몰과 네온이 펼쳐집니다.",
        fr: "Le quartier commerçant central de Chongqing, autour du monument des années 1940, entouré de centres commerciaux et de néons.",
        de: "Chongqings zentrales Einkaufsviertel rund um das Denkmal der 1940er Jahre, umgeben von Malls und Neonlicht.",
        ru: "Центральный торговый район Чунцина вокруг памятника 1940-х годов, окружённый торговыми центрами и неоном.",
        ar: "الحي التجاري المركزي في تشونغتشينغ حول نصب الأربعينيات، وتحيط به المراكز التجارية والأضواء."
      }
    },
    {
      id: "wulong-karst", zh: "武隆天生三桥", kind: "mountain", palette: "stone", hours: 5, ticket: "¥135", photosPending: true,
      photos: ["/uploads/real/bing-cq-wulong-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Wulong Karst", es: "Karst de Wulong", ja: "武隆天生三橋", ko: "우룽 카르스트", fr: "Karst de Wulong", de: "Wulong-Karst", ru: "Карст Улун", ar: "كارست وولونغ" },
      blurb: {
        en: "A dramatic karst landscape of natural stone bridges, sinkholes and cliffs, a day trip from the city.",
        es: "Un paisaje kárstico de puentes naturales de piedra, dolinas y acantilados, excursión de un día desde la ciudad.",
        ja: "天然石橋、陥没穴、断崖が連なるカルスト地形。市内から日帰りできます。",
        ko: "천연 석교와 싱크홀, 절벽이 펼쳐지는 카르스트 지형. 시내에서 당일치기로 다녀올 수 있습니다.",
        fr: "Un paysage karstique spectaculaire de ponts naturels, dolines et falaises, excursion d'une journée depuis la ville.",
        de: "Eine dramatische Karstlandschaft aus natürlichen Steinbrücken, Dolinen und Klippen, ein Tagesausflug von der Stadt.",
        ru: "Живописный карстовый ландшафт с природными каменными мостами, воронками и скалами; поездка на день.",
        ar: "منظر كارستي درامي بجسور حجرية طبيعية وحفر وهاويات، رحلة يوم من المدينة."
      }
    },
    {
      id: "dazu-rock-carvings", zh: "大足石刻", kind: "temple", palette: "gold", hours: 4, ticket: "¥115", photosPending: true,
      photos: ["/uploads/real/bing-cq-dazu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Dazu Rock Carvings", es: "Esculturas Rupestres de Dazu", ja: "大足石刻", ko: "다쭈 석각", fr: "Sculptures rupestres de Dazu", de: "Felsreliefs von Dazu", ru: "Наскальные рельефы Дацзу", ar: "نقوش داتسو الصخرية" },
      blurb: {
        en: "UNESCO-listed Buddhist, Taoist and Confucian cliff carvings from the 9th–13th centuries, east of Chongqing.",
        es: "Esculturas en acantilados budistas, taoístas y confucianas de los siglos IX–XIII, declaradas Patrimonio de la UNESCO.",
        ja: "9～13世紀の仏教・道教・儒教の磨崖石刻。UNESCO世界遺産で、重慶東部にあります。",
        ko: "9~13세기 불교·도교·유교의 마애석각. 유네스코 세계유산으로 충칭 동쪽에 있습니다.",
        fr: "Des sculptures rupestres bouddhistes, taoïstes et confucéennes des IXe–XIIIe siècles, classées UNESCO, à l'est de Chongqing.",
        de: "UNESCO-gelistete buddhistische, daoistische und konfuzianische Felsreliefs aus dem 9.–13. Jahrhundert östlich von Chongqing.",
        ru: "Буддийские, даосские и конфуцианские наскальные рельефы IX–XIII веков, объект ЮНЕСКО к востоку от Чунцина.",
        ar: "نقوش صخرية بوذية وطاوية وكونفوشيوسية من القرنين التاسع والثالث عشر، مدرجة في اليونسكو شرق تشونغتشينغ."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "hongya-cave", hours: 2, transport: "walk" },
      { id: "jiefangbei", hours: 1.5, transport: "walk" },
      { id: "yangtze-cableway", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "liziba-monorail", hours: 1, transport: "metro" },
      { id: "three-gorges-museum", hours: 2, transport: "taxi" },
      { id: "eling-no2-factory", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "ciqikou", hours: 2, transport: "metro" }] },
    { stops: [{ id: "wulong-karst", hours: 5, transport: "taxi" }] }
  ];
})();
