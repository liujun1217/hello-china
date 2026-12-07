/* Guangzhou expansion: six popular attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "guangzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yuexiu-park", zh: "越秀公园", kind: "garden", palette: "jade", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gz-yuexiu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Yuexiu Park", es: "Parque Yuexiu", ja: "越秀公園", ko: "웨슈 공원", fr: "Parc Yuexiu", de: "Yuexiu-Park", ru: "Парк Юэсю", ar: "حديقة يويشيو" },
      blurb: {
        en: "Guangzhou's green heart, home to the Five Rams Statue, the Zhenhai Tower and a quiet lake.",
        es: "El corazón verde de Cantón, con la Estatua de los Cinco Carneros, la Torre Zhenhai y un lago tranquilo.",
        ja: "広州の緑の中心。五羊像、鎮海楼、静かな湖があります。",
        ko: "광저우의 녹색 심장. 오양상, 전해루, 조용한 호수가 있습니다.",
        fr: "Le cœur vert de Canton, avec la statue des Cinq Béliers, la tour Zhenhai et un lac paisible.",
        de: "Guangzhous grünes Herz mit der Fünf-Widder-Statue, dem Zhenhai-Turm und einem stillen See.",
        ru: "Зелёное сердце Гуанчжоу: статуя пяти баранов, башня Чжэньхай и тихое озеро.",
        ar: "قلب قوانغتشو الأخضر، يضم تمثال الكباش الخمسة وبرج تشنهاي وبحيرة هادئة."
      }
    },
    {
      id: "beijing-road", zh: "北京路步行街", kind: "lane", palette: "festival", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gz-beijingroad-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Beijing Road", es: "Calle Beijing", ja: "北京路", ko: "베이징로", fr: "Rue de Pékin", de: "Peking-Straße", ru: "Пекинская улица", ar: "شارع بكين" },
      blurb: {
        en: "A busy pedestrian shopping street with old city remains under glass, malls and street food.",
        es: "Una concurrida calle peatonal con restos de la ciudad antigua bajo cristal, centros comerciales y comida callejera.",
        ja: "旧市街の遺構をガラス越しに見られる賑やかな歩行者天国。商店街と屋台があります。",
        ko: "유리 아래 옛 도시 유적이 있는 번화한 보행자 거리. 쇼핑몰과 길거리 음식이 있습니다.",
        fr: "Une rue piétonne animée avec des vestiges de la vieille ville sous verre, des centres commerciaux et de la street food.",
        de: "Eine belebte Fußgängerzone mit altem Stadtmauerrest unter Glas, Einkaufszentren und Streetfood.",
        ru: "Оживлённая пешеходная улица с остатками старого города под стеклом, торговыми центрами и уличной едой.",
        ar: "شارع تسوق للمشاة مزدحم يضم آثار المدينة القديمة تحت الزجاج ومراكز تجارية وطعام الشارع."
      }
    },
    {
      id: "yongqing-fang", zh: "永庆坊", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gz-yongqing-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Yongqing Fang", es: "Yongqing Fang", ja: "永慶坊", ko: "융칭팡", fr: "Yongqing Fang", de: "Yongqing Fang", ru: "Юнцин-фан", ar: "يونغتشينغ فانغ" },
      blurb: {
        en: "A restored Xiguan neighbourhood of arcaded shophouses, craft studios and Cantonese snack shops.",
        es: "Un barrio Xiguan restaurado con casas de soportales, talleres artesanales y tiendas de aperitivos cantoneses.",
        ja: "西関の町並みを再開発したエリア。アーケードの商家、工芸店、広東小吃のお店が並びます。",
        ko: "시관 지구를 복원한 거리. 아케이드 상점, 공예 작업실, 광둥 간식점이 있습니다.",
        fr: "Un quartier Xiguan restauré avec des maisons à arcades, des ateliers d'artisanat et des snacks cantonais.",
        de: "Ein restauriertes Xiguan-Viertel mit Arkadenhäusern, Handwerkswerkstätten und kantonesischen Imbissen.",
        ru: "Восстановленный квартал Сигуань с аркадными домами, ремесленными мастерскими и кантонскими закусками.",
        ar: "حي شيغوان مرمم بمنازل ذات أروقة وورش حرفية ومتاجر وجبات كانتونية خفيفة."
      }
    },
    {
      id: "guangdong-museum", zh: "广东省博物馆", kind: "palace", palette: "mist", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-gz-museum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Guangdong Museum", es: "Museo de Guangdong", ja: "広東省博物館", ko: "광둥성 박물관", fr: "Musée du Guangdong", de: "Guangdong-Museum", ru: "Музей Гуандуна", ar: "متحف قوانغدونغ" },
      blurb: {
        en: "A landmark museum beside Zhujiang New Town, covering Lingnan art, ceramics, nature and local history.",
        es: "Un museo emblemático junto a Zhujiang New Town, con arte Lingnan, cerámica, naturaleza e historia local.",
        ja: "珠江新城にあるランドマーク的博物館。嶺南美術、陶磁器、自然、地域史を展示します。",
        ko: "주장 신도시 옆의 랜드마크 박물관. 링난 예술, 도자기, 자연, 지역사를 다룹니다.",
        fr: "Un musée emblématique près de Zhujiang New Town, consacré à l'art Lingnan, la céramique, la nature et l'histoire locale.",
        de: "Ein Wahrzeichenmuseum neben Zhujiang New Town mit Lingnan-Kunst, Keramik, Natur und lokaler Geschichte.",
        ru: "Знаковый музей рядом с Чжуцзян-Нью-Таун: искусство Линнань, керамика, природа и местная история.",
        ar: "متحف بارز بجوار تشوجيانغ نيو تاون، يغطي فن لينغنان والخزف والطبيعة والتاريخ المحلي."
      }
    },
    {
      id: "sun-yat-sen-memorial-hall", zh: "中山纪念堂", kind: "palace", palette: "jade", hours: 1, ticket: "¥10", photosPending: true,
      photos: ["/uploads/real/bing-gz-memorial-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Sun Yat-sen Memorial Hall", es: "Salón Conmemorativo de Sun Yat-sen", ja: "中山記念堂", ko: "쑨원 기념당", fr: "Mémorial Sun Yat-sen", de: "Sun-Yat-sen-Gedächtnishalle", ru: "Мемориальный зал Сунь Ятсена", ar: "قاعة ذكرى صن يات سين" },
      blurb: {
        en: "An octagonal 1931 hall with a blue-tiled roof, set in gardens and dedicated to Sun Yat-sen.",
        es: "Una sala octogonal de 1931 con tejado azul, en jardines y dedicada a Sun Yat-sen.",
        ja: "1931年建造の八角形のホール。青い瓦屋根と庭園を持ち、孫文を記念します。",
        ko: "1931년 지어진 팔각형 홀. 푸른 기와지붕과 정원이 있으며 쑨원을 기념합니다.",
        fr: "Une salle octogonale de 1931 au toit de tuiles bleues, dans des jardins, dédiée à Sun Yat-sen.",
        de: "Eine achteckige Halle von 1931 mit blauem Ziegeldach in Gärten, Sun Yat-sen gewidmet.",
        ru: "Восьмиугольный зал 1931 года с синей черепичной крышей в садах, посвящён Сунь Ятсену.",
        ar: "قاعة مثمنة من عام 1931 بسقف قرميد أزرق داخل حدائق، مخصصة لصن يات سين."
      }
    },
    {
      id: "baiyun-mountain", zh: "白云山", kind: "mountain", palette: "mist", hours: 3, ticket: "¥5", photosPending: true,
      photos: ["/uploads/real/bing-gz-baiyun-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Baiyun Mountain", es: "Monte Baiyun", ja: "白雲山", ko: "바이윈산", fr: "Mont Baiyun", de: "Baiyun-Berg", ru: "Гора Байюнь", ar: "جبل بايون" },
      blurb: {
        en: "A wooded mountain park north of the city, with walking trails and views over the Pearl River delta.",
        es: "Un parque montañoso boscoso al norte de la ciudad, con senderos y vistas al delta del río de las Perlas.",
        ja: "市北部の森林公園。ハイキングコースと珠江デルタの眺めがあります。",
        ko: "도시 북쪽의 숲 산악 공원. 산책로와 주강 삼각주 전망이 있습니다.",
        fr: "Un parc montagneux boisé au nord de la ville, avec sentiers et vues sur le delta de la rivière des Perles.",
        de: "Ein bewaldeter Bergpark nördlich der Stadt mit Wanderwegen und Blick auf das Perlflussdelta.",
        ru: "Лесистый горный парк к северу от города с тропами и видами на дельту Жемчужной реки.",
        ar: "حديقة جبلية مشجرة شمال المدينة، بممرات مشي وإطلالات على دلتا نهر اللؤلؤ."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "canton-tower", hours: 2, transport: "metro" },
      { id: "guangdong-museum", hours: 2.5, transport: "walk" },
      { id: "beijing-road", hours: 1.5, transport: "metro" }
    ] },
    { stops: [
      { id: "chen-clan-hall", hours: 1.5, transport: "metro" },
      { id: "shamian-island", hours: 1.5, transport: "walk" },
      { id: "yongqing-fang", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yuexiu-park", hours: 2, transport: "metro" },
      { id: "sun-yat-sen-memorial-hall", hours: 1, transport: "walk" },
      { id: "baiyun-mountain", hours: 3, transport: "taxi" }
    ] }
  ];
})();
