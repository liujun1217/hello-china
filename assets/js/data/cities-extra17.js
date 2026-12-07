/* Macau expansion: six popular attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "macau";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "venetian-macau", zh: "澳门威尼斯人", kind: "palace", palette: "gold", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-mo-venetian-2.jpg"], photoCredit: "Bing Images",
      name: { en: "The Venetian Macao", es: "The Venetian Macao", ja: "マカオ・ベネチアン", ko: "베네시안 마카오", fr: "The Venetian Macao", de: "The Venetian Macao", ru: "Венецианский Макао", ar: "فينيسيان ماكاو" },
      blurb: {
        en: "A huge Venetian-themed resort with indoor canals, gondola rides, shops and a casino.",
        es: "Un enorme complejo temático veneciano con canales interiores, paseos en góndola, tiendas y casino.",
        ja: "屋内運河、ゴンドラ、ショップ、カジノを備えた巨大なベネチア風リゾート。",
        ko: "실내 운하와 곤돌라, 상점, 카지노가 있는 거대한 베네치아 테마 리조트.",
        fr: "Un immense complexe vénitien avec canaux intérieurs, gondoles, boutiques et casino.",
        de: "Ein riesiges Venedig-Themenresort mit Innenkanälen, Gondeln, Geschäften und Casino.",
        ru: "Огромный курорт в венецианском стиле с внутренними каналами, гондолами, магазинами и казино.",
        ar: "منتجع ضخم بطابع البندقية بقنوات داخلية ورحلات غوندولا ومتاجر وكازينو."
      }
    },
    {
      id: "rua-do-cunha", zh: "官也街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-mo-cunha-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Rua do Cunha", es: "Rua do Cunha", ja: "官也街", ko: "루아 두 쿠냐", fr: "Rua do Cunha", de: "Rua do Cunha", ru: "Улица Руа-ду-Кунья", ar: "شارع روا دو كونيا" },
      blurb: {
        en: "A short Taipa food street packed with almond cookies, jerky, egg tarts and Portuguese restaurants.",
        es: "Una corta calle gastronómica de Taipa con galletas de almendra, cecina, tartas de huevo y restaurantes portugueses.",
        ja: "タイパの短いグルメ街。アーモンドクッキー、肉干、エッグタルト、ポルトガル料理店が並びます。",
        ko: "타이파의 짧은 먹자골목. 아몬드 쿠키, 육포, 에그타르트, 포르투갈 음식점이 있습니다.",
        fr: "Une courte rue gourmande de Taipa avec biscuits aux amandes, viande séchée, tartes aux œufs et restaurants portugais.",
        de: "Eine kurze Food-Straße in Taipa mit Mandelkeksen, Trockenfleisch, Eiertorten und portugiesischen Restaurants.",
        ru: "Короткая гастрономическая улица Тайпы с миндальным печеньем, вяленым мясом, яичными тартами и португальскими ресторанами.",
        ar: "شارع طعام قصير في تايبا يضم كعك اللوز واللحم المجفف وتارت البيض ومطاعم برتغالية."
      }
    },
    {
      id: "a-ma-temple", zh: "妈阁庙", kind: "temple", palette: "gold", hours: 1, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-mo-amatemple-1.jpg"], photoCredit: "Bing Images",
      name: { en: "A-Ma Temple", es: "Templo de A-Má", ja: "媽閣廟", ko: "아마 사원", fr: "Temple d'A-Ma", de: "A-Ma-Tempel", ru: "Храм А-Ма", ar: "معبد آ ما" },
      blurb: {
        en: "Macau's oldest temple, a hillside shrine to the sea goddess that gave the city its Portuguese name.",
        es: "El templo más antiguo de Macao, un santuario en la colina dedicado a la diosa del mar que dio nombre a la ciudad.",
        ja: "マカオ最古の寺。海の女神を祀る丘の上の廟で、都市のポルトガル名の由来です。",
        ko: "마카오에서 가장 오래된 사원. 바다의 여신을 모시는 언덕 사당으로 도시 이름의 유래입니다.",
        fr: "Le plus ancien temple de Macao, un sanctuaire de colline dédié à la déesse de la mer, à l'origine du nom portugais de la ville.",
        de: "Macaus ältester Tempel, ein Hangschrein für die Meeresgöttin, der der Stadt ihren portugiesischen Namen gab.",
        ru: "Старейший храм Макао, святилище морской богини на склоне, давшее городу португальское имя.",
        ar: "أقدم معبد في ماكاو، مزار على تل للإلهة البحرية التي منحت المدينة اسمها البرتغالي."
      }
    },
    {
      id: "macau-museum", zh: "澳门博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "MOP15", photosPending: true,
      photos: ["/uploads/real/bing-mo-museum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Macau Museum", es: "Museo de Macao", ja: "マカオ博物館", ko: "마카오 박물관", fr: "Musée de Macao", de: "Macau-Museum", ru: "Музей Макао", ar: "متحف ماكاو" },
      blurb: {
        en: "A museum inside the Monte Fort, covering Macau's Portuguese, Chinese and maritime history.",
        es: "Un museo dentro del Fuerte del Monte, sobre la historia portuguesa, china y marítima de Macao.",
        ja: "モンテの砦にある博物館。マカオのポルトガル、中国、海洋の歴史を紹介します。",
        ko: "몬테 요새 안의 박물관. 마카오의 포르투갈·중국·해양 역사를 다룹니다.",
        fr: "Un musée dans le fort de Monte, consacré à l'histoire portugaise, chinoise et maritime de Macao.",
        de: "Ein Museum im Monte-Fort über die portugiesische, chinesische und maritime Geschichte Macaus.",
        ru: "Музей в форте Монте, посвящённый португальской, китайской и морской истории Макао.",
        ar: "متحف داخل حصن مونتي، يغطي تاريخ ماكاو البرتغالي والصيني والبحري."
      }
    },
    {
      id: "coloane-village", zh: "路环岛", kind: "water", palette: "jade", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-mo-coloane-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Coloane Village & Beach", es: "Coloane y su playa", ja: "コロアン島", ko: "콜로안 섬", fr: "Village et plage de Coloane", de: "Coloane-Dorf & Strand", ru: "Деревня и пляж Колоан", ar: "قرية وشاطئ كولوان" },
      blurb: {
        en: "Macau's quiet southern island, with a village square, temples, seafood restaurants and Black Sand Beach.",
        es: "La tranquila isla meridional de Macao, con plaza, templos, restaurantes de marisco y la playa de Arena Negra.",
        ja: "マカオ南部の静かな島。村の広場、寺、海鮮レストラン、黒砂のビーチがあります。",
        ko: "마카오 남쪽의 조용한 섬. 마을 광장, 사원, 해산물 식당, 검은 모래 해변이 있습니다.",
        fr: "L'île tranquille du sud de Macao, avec place de village, temples, restaurants de fruits de mer et plage de sable noir.",
        de: "Macaus ruhige Südinsel mit Dorfplatz, Tempeln, Meeresfrüchterestaurants und dem Black Sand Beach.",
        ru: "Тихий южный остров Макао с деревенской площадью, храмами, рыбными ресторанами и пляжем Чёрного песка.",
        ar: "جزيرة ماكاو الجنوبية الهادئة، بساحة قرية ومعابد ومطاعم مأكولات بحرية وشاطئ الرمال السوداء."
      }
    },
    {
      id: "guia-fortress", zh: "东望洋炮台", kind: "tower", palette: "stone", hours: 1, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-mo-guia-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Guia Fortress", es: "Fortaleza de Guia", ja: "東望洋砲台", ko: "기아 요새", fr: "Forteresse de Guia", de: "Guia-Festung", ru: "Крепость Гуиа", ar: "قلعة غويا" },
      blurb: {
        en: "A 17th-century hilltop fortress with a lighthouse and chapel, offering views over the whole peninsula.",
        es: "Una fortaleza del siglo XVII en lo alto de una colina con faro y capilla, con vistas a toda la península.",
        ja: "灯台と礼拝堂がある17世紀の丘の要塞。半島全体を見渡せます。",
        ko: "등대와 예배당이 있는 17세기 언덕 요새. 반도 전체를 조망할 수 있습니다.",
        fr: "Une forteresse du XVIIe siècle sur une colline avec phare et chapelle, offrant une vue sur toute la péninsule.",
        de: "Eine Festung aus dem 17. Jahrhundert auf einem Hügel mit Leuchtturm und Kapelle und Blick über die ganze Halbinsel.",
        ru: "Крепость XVII века на холме с маяком и часовней, откуда открывается вид на весь полуостров.",
        ar: "قلعة من القرن السابع عشر على تل مع منارة وكنيسة، وتطل على شبه الجزيرة بأكملها."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "ruins-st-pauls", hours: 1, transport: "walk" },
      { id: "senado-square", hours: 1, transport: "walk" },
      { id: "macau-museum", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "a-ma-temple", hours: 1, transport: "taxi" },
      { id: "guia-fortress", hours: 1, transport: "taxi" },
      { id: "macau-tower", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "venetian-macau", hours: 2, transport: "taxi" },
      { id: "rua-do-cunha", hours: 1.5, transport: "walk" },
      { id: "coloane-village", hours: 2, transport: "taxi" }
    ] }
  ];
})();
