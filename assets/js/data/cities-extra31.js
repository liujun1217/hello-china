/* Tianjin expansion: three attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "tianjin";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "porcelain-house", zh: "瓷房子", kind: "palace", palette: "gold", hours: 1, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-tj-porcelain-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Porcelain House", es: "Casa de Porcelana", ja: "磁器房子", ko: "도자기 집", fr: "Maison de porcelaine", de: "Porzellanhaus", ru: "Фарфоровый дом", ar: "بيت الخزف" },
      blurb: {
        en: "A French-style villa covered inside and out with millions of porcelain shards, vases and jade.",
        es: "Una villa francesa cubierta por dentro y por fuera con millones de fragmentos de porcelana, jarrones y jade.",
        ja: "何百万もの陶磁器片、花瓶、玉で内外を覆われたフランス風別荘。",
        ko: "수백만 개의 도자기 조각과 화병, 옥으로 안팎을 덮은 프랑스풍 저택.",
        fr: "Une villa française recouverte intérieurement et extérieurement de millions d'éclats de porcelaine, vases et jade.",
        de: "Eine französische Villa, innen und außen mit Millionen Porzellanscherben, Vasen und Jade bedeckt.",
        ru: "Французская вилла, внутри и снаружи покрытая миллионами фарфоровых осколков, ваз и нефрита.",
        ar: "فيلا فرنسية مغطاة من الداخل والخارج بملايين شظايا الخزف والمزهريات واليشم."
      }
    },
    {
      id: "ancient-culture-street", zh: "古文化街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tj-culture-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Ancient Culture Street", es: "Calle de la Cultura Antigua", ja: "古文化街", ko: "고문화 거리", fr: "Rue de la culture ancienne", de: "Straße der alten Kultur", ru: "Улица древней культуры", ar: "شارع الثقافة القديمة" },
      blurb: {
        en: "A Qing-style pedestrian street of temple fairs, folk crafts, teahouses and Tianjin snacks.",
        es: "Una calle peatonal de estilo Qing con ferias de templo, artesanías, casas de té y aperitivos de Tianjin.",
        ja: "清代風の歩行者街。縁日、民芸品、茶館、天津小吃が並びます。",
        ko: "청나라풍 보행자 거리. 사찰 시장, 민예품, 찻집, 톈진 간식이 있습니다.",
        fr: "Une rue piétonne de style Qing avec foires de temple, artisanat, maisons de thé et snacks de Tianjin.",
        de: "Eine Fußgängerstraße im Qing-Stil mit Tempelmärkten, Kunsthandwerk, Teehäusern und Tianjin-Snacks.",
        ru: "Пешеходная улица в стиле Цин с храмовыми ярмарками, ремёслами, чайными и закусками Тяньцзиня.",
        ar: "شارع للمشاة على طراز تشينغ بأسواق معابد وحرف شعبية ومقاهي شاي ووجبات تيانجين."
      }
    },
    {
      id: "tianjin-museum", zh: "天津博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tj-museum-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Tianjin Museum", es: "Museo de Tianjin", ja: "天津博物館", ko: "톈진 박물관", fr: "Musée de Tianjin", de: "Tianjin-Museum", ru: "Музей Тяньцзиня", ar: "متحف تيانجين" },
      blurb: {
        en: "A modern museum of Chinese painting, porcelain, jade and Tianjin's treaty-port history.",
        es: "Un museo moderno de pintura china, porcelana, jade y la historia de Tianjin como puerto abierto.",
        ja: "中国画、陶磁器、玉、天津の開港史を扱う近代博物館。",
        ko: "중국 회화, 도자기, 옥, 톈진 개항 역사를 다루는 현대 박물관.",
        fr: "Un musée moderne de peinture chinoise, porcelaine, jade et histoire de Tianjin comme port ouvert.",
        de: "Ein modernes Museum für chinesische Malerei, Porzellan, Jade und die Geschichte Tianjins als Vertragshafen.",
        ru: "Современный музей китайской живописи, фарфора, нефрита и истории Тяньцзиня как договорного порта.",
        ar: "متحف حديث للرسم الصيني والخزف واليشم وتاريخ تيانجين كمنفذ معاهدات."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianjin-eye", hours: 1.5, transport: "walk" },
      { id: "ancient-culture-street", hours: 1.5, transport: "taxi" },
      { id: "porcelain-house", hours: 1, transport: "taxi" }
    ] },
    { stops: [
      { id: "italian-style-town", hours: 1.5, transport: "walk" },
      { id: "five-great-avenues", hours: 2, transport: "taxi" },
      { id: "tianjin-museum", hours: 2, transport: "taxi" }
    ] }
  ];
})();
