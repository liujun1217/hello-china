/* Taipei expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "taipei";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "chiang-kai-shek-memorial", zh: "中正纪念堂", kind: "palace", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-memorial-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Chiang Kai-shek Memorial Hall", es: "Salón Conmemorativo de Chiang Kai-shek", ja: "中正紀念堂", ko: "장제스 기념당", fr: "Mémorial Tchang Kaï-chek", de: "Chiang-Kai-shek-Gedächtnishalle", ru: "Мемориал Чан Кайши", ar: "قاعة ذكرى شيانغ كاي شيك" },
      blurb: {
        en: "A grand white memorial hall with a blue roof, set in a park with ceremonial gates and gardens.",
        es: "Una gran sala conmemorativa blanca de tejado azul, en un parque con puertas ceremoniales y jardines.",
        ja: "青い屋根の白い記念堂。儀礼門と庭園のある公園内にあります。",
        ko: "푸른 지붕의 흰색 기념당. 의례문과 정원이 있는 공원에 있습니다.",
        fr: "Une grande salle commémorative blanche au toit bleu, dans un parc avec portes cérémonielles et jardins.",
        de: "Eine große weiße Gedächtnishalle mit blauem Dach in einem Park mit Zeremonientoren und Gärten.",
        ru: "Большой белый мемориальный зал с синей крышей в парке с церемониальными воротами и садами.",
        ar: "قاعة تذكارية بيضاء كبيرة بسقف أزرق، داخل حديقة ببوابات احتفالية وحدائق."
      }
    },
    {
      id: "longshan-temple", zh: "龙山寺", kind: "temple", palette: "gold", hours: 1, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-longshan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Longshan Temple", es: "Templo Longshan", ja: "龍山寺", ko: "룽산사", fr: "Temple Longshan", de: "Longshan-Tempel", ru: "Храм Луншань", ar: "معبد لونغشان" },
      blurb: {
        en: "Taipei's most famous folk temple, an ornate hall of carved wood, stone and incense in Wanhua.",
        es: "El templo popular más famoso de Taipéi, una sala ornamentada de madera tallada, piedra e incienso en Wanhua.",
        ja: "台北で最も有名な民間信仰の寺。万華にある彫刻木造と石、線香の豪華な本堂です。",
        ko: "타이베이에서 가장 유명한 민간 신앙 사원. 완화의 조각 목조와 석재, 향으로 유명합니다.",
        fr: "Le temple populaire le plus célèbre de Taipei, une salle ornée de bois sculpté, de pierre et d'encens à Wanhua.",
        de: "Taipeis berühmtester Volkstempel, eine prunkvolle Halle aus geschnitztem Holz, Stein und Weihrauch in Wanhua.",
        ru: "Самый известный народный храм Тайбэя: богато украшенный зал из резного дерева и камня с благовониями в Ваньхуа.",
        ar: "أشهر معبد شعبي في تايبيه، قاعة مزخرفة بخشب منحوت وحجر وبخور في وانوا."
      }
    },
    {
      id: "ximending", zh: "西门町", kind: "lane", palette: "festival", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-ximending-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Ximending", es: "Ximending", ja: "西門町", ko: "시먼딩", fr: "Ximending", de: "Ximending", ru: "Симэньдин", ar: "شيمندينغ" },
      blurb: {
        en: "Taipei's youth and street-fashion district, with neon shopping streets, cinemas and snack stalls.",
        es: "El distrito de moda juvenil de Taipéi, con calles comerciales de neón, cines y puestos de comida.",
        ja: "台北の若者とストリートファッションの街。ネオンの商店街、映画館、屋台があります。",
        ko: "타이베이의 젊음과 스트리트 패션 지구. 네온 상점가, 영화관, 간식 노점이 있습니다.",
        fr: "Le quartier jeune et streetwear de Taipei, avec rues commerçantes néon, cinémas et snacks.",
        de: "Taipeis Jugend- und Streetfashion-Viertel mit Neon-Einkaufsstraßen, Kinos und Imbissen.",
        ru: "Молодёжный район Тайбэя с неоновыми торговыми улицами, кинотеатрами и закусочными.",
        ar: "حي الشباب وأزياء الشارع في تايبيه، بشوارع تسوق مضيئة ودور سينما وأكشاك طعام."
      }
    },
    {
      id: "elephant-mountain", zh: "象山", kind: "mountain", palette: "dusk", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-elephant-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Elephant Mountain", es: "Monte Elefante", ja: "象山", ko: "샹산", fr: "Mont Éléphant", de: "Elefantenberg", ru: "Гора Слона", ar: "جبل الفيل" },
      blurb: {
        en: "A short, steep trail with the classic sunset and night view of Taipei 101 and the city skyline.",
        es: "Un sendero corto y empinado con la clásica vista al atardecer y de noche del Taipei 101 y la ciudad.",
        ja: "台北101と街の夕景・夜景で有名な、短く急なハイキングコース。",
        ko: "타이베이 101과 도시 야경으로 유명한 짧고 가파른 산책로.",
        fr: "Un sentier court et raide avec la vue classique au coucher du soleil et de nuit sur Taipei 101.",
        de: "Ein kurzer, steiler Weg mit dem klassischen Sonnenuntergangs- und Nachtblick auf Taipei 101.",
        ru: "Короткая крутая тропа с классическим видом на Taipei 101 на закате и ночью.",
        ar: "ممر قصير وشديد الانحدار بإطلالة الغروب والليل الكلاسيكية على تايبيه 101."
      }
    },
    {
      id: "jiufen", zh: "九份", kind: "lane", palette: "festival", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-jiufen-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Jiufen", es: "Jiufen", ja: "九份", ko: "주펀", fr: "Jiufen", de: "Jiufen", ru: "Цзюфэнь", ar: "جيوفن" },
      blurb: {
        en: "A hillside former gold-mining town of narrow lanes, teahouses and lantern-lit views over the coast.",
        es: "Una antigua ciudad minera en una colina con callejones, casas de té y vistas iluminadas por farolillos sobre la costa.",
        ja: "丘にある旧金山の町。狭い路地、茶館、提灯に照らされた海岸の眺めが魅力です。",
        ko: "언덕의 옛 금광 마을. 좁은 골목, 찻집, 등불이 비치는 해안 전망이 있습니다.",
        fr: "Une ancienne ville minière à flanc de colline avec ruelles, maisons de thé et vues éclairées de lanternes sur la côte.",
        de: "Eine ehemalige Goldgräberstadt am Hang mit engen Gassen, Teehäusern und laternenbeleuchtetem Küstenblick.",
        ru: "Бывший золотодобывающий городок на склоне с узкими улочками, чайными и видом на побережье в свете фонарей.",
        ar: "بلدة تعدين ذهب سابقة على منحدر بأزقة ضيقة ومقاهي شاي وإطلالات على الساحل مضاءة بالفوانيس."
      }
    },
    {
      id: "tamsui-old-street", zh: "淡水老街", kind: "water", palette: "dusk", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-tp-tamsui-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Tamsui Old Street", es: "Calle Antigua de Tamsui", ja: "淡水老街", ko: "단수이 옛 거리", fr: "Vieille rue de Tamsui", de: "Tamsui-Altstadt", ru: "Старая улица Тамсуй", ar: "شارع تامسوي القديم" },
      blurb: {
        en: "A riverside old street of snack shops and temples, with sunset views over the Tamsui River and ferry rides.",
        es: "Una calle antigua junto al río con tiendas de aperitivos y templos, vistas al atardecer y paseos en ferry.",
        ja: "川沿いの古い商店街。小吃店、寺、夕日、フェリー遊びが楽しめます。",
        ko: "강변의 옛 상점가. 간식점, 사원, 노을, 페리 유람을 즐길 수 있습니다.",
        fr: "Une vieille rue au bord de la rivière avec snacks, temples, coucher de soleil et balades en ferry.",
        de: "Eine alte Straße am Fluss mit Imbissen, Tempeln, Sonnenuntergang und Fährfahrten.",
        ru: "Старая улица у реки с закусочными, храмами, закатом и паромными прогулками.",
        ar: "شارع قديم على ضفة النهر بمتاجر وجبات خفيفة ومعابد وإطلالات غروب ورحلات عبّارة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "taipei-101", hours: 2, transport: "metro" },
      { id: "elephant-mountain", hours: 2, transport: "taxi" },
      { id: "ximending", hours: 1.5, transport: "metro" }
    ] },
    { stops: [
      { id: "national-palace-museum", hours: 3, transport: "taxi" },
      { id: "shilin-night-market", hours: 1.5, transport: "taxi" },
      { id: "longshan-temple", hours: 1, transport: "metro" }
    ] },
    { stops: [
      { id: "chiang-kai-shek-memorial", hours: 1.5, transport: "metro" },
      { id: "tamsui-old-street", hours: 2, transport: "metro" }
    ] },
    { stops: [{ id: "jiufen", hours: 3, transport: "taxi" }] }
  ];
})();
