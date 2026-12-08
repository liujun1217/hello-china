/* Wuxi expansion: five attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "wuxi";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nianhua-bay", zh: "拈花湾", kind: "garden", palette: "dusk", hours: 3, ticket: "¥120",
      photos: ["/uploads/real/nianhua-bay-1.jpg", "/uploads/real/nianhua-bay-2.jpg", "/uploads/real/nianhua-bay-3.jpg", "/uploads/real/nianhua-bay-4.jpg", "/uploads/real/nianhua-bay-5.jpg", "/uploads/real/nianhua-bay-6.jpg", "/uploads/real/nianhua-bay-7.jpg", "/uploads/real/nianhua-bay-8.jpg", "/uploads/real/nianhua-bay-9.jpg", "/uploads/real/nianhua-bay-10.jpg"], photoCredit: "Bing Images",
      name: { en: "Nianhua Bay", es: "Bahía Nianhua", ja: "拈花湾", ko: "녠화만", fr: "Baie de Nianhua", de: "Nianhua-Bucht", ru: "Бухта Няньхуа", ar: "خليج نيان هوا" },
      blurb: {
        en: "A Zen-themed resort of wooden buildings, gardens, teahouses and evening light shows beside Taihu Lake.",
        es: "Un complejo de estilo zen con edificios de madera, jardines, casas de té y espectáculos nocturnos junto al lago Taihu.",
        ja: "太湖のほとりにある禅テーマのリゾート。木造建築、庭園、茶館、夜のライトショーがあります。",
        ko: "타이후호 옆 선 테마 리조트. 목조 건물, 정원, 찻집, 야간 조명 쇼가 있습니다.",
        fr: "Un complexe zen en bois avec jardins, maisons de thé et spectacles lumineux au bord du lac Taihu.",
        de: "Ein Zen-Resort aus Holzbauten mit Gärten, Teehäusern und abendlichen Lichtshows am Taihu-See.",
        ru: "Дзен-курорт с деревянными зданиями, садами, чайными и вечерними световыми шоу у озера Тайху.",
        ar: "منتجع بطابع زن بمبانٍ خشبية وحدائق ومقاهي شاي وعروض ضوء مسائية بجوار بحيرة تايهو."
      }
    },
    {
      id: "nanchang-street", zh: "南长街", kind: "lane", palette: "night", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/nanchang-street-1.jpg", "/uploads/real/nanchang-street-2.jpg", "/uploads/real/nanchang-street-3.jpg", "/uploads/real/nanchang-street-4.jpg", "/uploads/real/nanchang-street-5.jpg", "/uploads/real/nanchang-street-6.jpg", "/uploads/real/nanchang-street-7.jpg", "/uploads/real/nanchang-street-8.jpg", "/uploads/real/nanchang-street-9.jpg", "/uploads/real/nanchang-street-10.jpg", "/uploads/real/nanchang-street-11.jpg", "/uploads/real/nanchang-street-12.jpg", "/uploads/real/nanchang-street-13.jpg", "/uploads/real/nanchang-street-14.jpg", "/uploads/real/nanchang-street-15.jpg", "/uploads/real/nanchang-street-16.jpg", "/uploads/real/nanchang-street-17.jpg", "/uploads/real/nanchang-street-18.jpg", "/uploads/real/nanchang-street-19.jpg", "/uploads/real/nanchang-street-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Nanchang Street", es: "Calle Nanchang", ja: "南長街", ko: "난창 거리", fr: "Rue Nanchang", de: "Nanchang-Straße", ru: "Улица Наньчан", ar: "شارع نانتشانغ" },
      blurb: {
        en: "A canal-side historic street of whitewashed houses, bridges, teahouses and evening food stalls.",
        es: "Una calle histórica junto al canal con casas encaladas, puentes, casas de té y puestos de comida nocturnos.",
        ja: "運河沿いの歴史ある通り。白壁の家、橋、茶館、夜の屋台が並びます。",
        ko: "운하변의 역사 거리. 흰 벽 집, 다리, 찻집, 야간 노점이 있습니다.",
        fr: "Une rue historique au bord du canal avec maisons blanches, ponts, maisons de thé et snacks du soir.",
        de: "Eine historische Straße am Kanal mit weiß getünchten Häusern, Brücken, Teehäusern und Abendimbissen.",
        ru: "Историческая улица у канала с белыми домами, мостами, чайными и вечерними закусочными.",
        ar: "شارع تاريخي على القناة ببيوت بيضاء وجسور ومقاهي شاي وأكشاك طعام مسائية."
      }
    },
    {
      id: "huishan-ancient-town", zh: "惠山古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free",
      photos: ["/uploads/real/huishan-town-1.jpg", "/uploads/real/huishan-town-2.jpg", "/uploads/real/huishan-town-3.jpg", "/uploads/real/huishan-town-4.jpg", "/uploads/real/huishan-town-5.jpg", "/uploads/real/huishan-town-6.jpg", "/uploads/real/huishan-town-7.jpg", "/uploads/real/huishan-town-8.jpg", "/uploads/real/huishan-town-9.jpg", "/uploads/real/huishan-town-10.jpg", "/uploads/real/huishan-town-11.jpg", "/uploads/real/huishan-town-12.jpg", "/uploads/real/huishan-town-13.jpg", "/uploads/real/huishan-town-14.jpg", "/uploads/real/huishan-town-15.jpg", "/uploads/real/huishan-town-16.jpg", "/uploads/real/huishan-town-17.jpg", "/uploads/real/huishan-town-18.jpg", "/uploads/real/huishan-town-19.jpg", "/uploads/real/huishan-town-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Huishan Ancient Town", es: "Ciudad Antigua de Huishan", ja: "恵山古鎮", ko: "후이산 고진", fr: "Vieille ville de Huishan", de: "Altstadt Huishan", ru: "Древний город Хуэйшань", ar: "بلدة هويشان القديمة" },
      blurb: {
        en: "A cluster of temples, ancestral halls and old lanes at the foot of Huishan, famous for clay figurines.",
        es: "Un conjunto de templos, salones ancestrales y callejones al pie de Huishan, famoso por sus figuras de barro.",
        ja: "恵山の麓にある寺、祠堂、古い路地の集まり。泥人形で知られます。",
        ko: "후이산 기슭의 사원, 사당, 옛 골목. 진흙 인형으로 유명합니다.",
        fr: "Un ensemble de temples, salles ancestrales et ruelles au pied de Huishan, célèbre pour ses figurines d'argile.",
        de: "Eine Ansammlung von Tempeln, Ahnengalerien und Gassen am Fuß des Huishan, berühmt für Tonfiguren.",
        ru: "Ансамбль храмов, родовых залов и старых переулков у подножия Хуэйшань, известный глиняными фигурками.",
        ar: "مجموعة من المعابد وقاعات الأجداد والأزقة عند سفح هويشان، تشتهر بتماثيل الطين."
      }
    },
    {
      id: "dangkou-ancient-town", zh: "荡口古镇", kind: "water", palette: "jade", hours: 2, ticket: "free",
      photos: ["/uploads/real/dangkou-town-1.jpg", "/uploads/real/dangkou-town-2.jpg", "/uploads/real/dangkou-town-3.jpg", "/uploads/real/dangkou-town-4.jpg", "/uploads/real/dangkou-town-5.jpg", "/uploads/real/dangkou-town-6.jpg", "/uploads/real/dangkou-town-7.jpg", "/uploads/real/dangkou-town-8.jpg", "/uploads/real/dangkou-town-9.jpg", "/uploads/real/dangkou-town-10.jpg", "/uploads/real/dangkou-town-11.jpg", "/uploads/real/dangkou-town-12.jpg", "/uploads/real/dangkou-town-13.jpg", "/uploads/real/dangkou-town-14.jpg", "/uploads/real/dangkou-town-15.jpg", "/uploads/real/dangkou-town-16.jpg", "/uploads/real/dangkou-town-17.jpg", "/uploads/real/dangkou-town-18.jpg", "/uploads/real/dangkou-town-19.jpg", "/uploads/real/dangkou-town-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Dangkou Ancient Town", es: "Ciudad Antigua de Dangkou", ja: "蕩口古鎮", ko: "당커우 고진", fr: "Vieille ville de Dangkou", de: "Altstadt Dangkou", ru: "Древний город Данкоу", ar: "بلدة دانغكو القديمة" },
      blurb: {
        en: "A quiet canal town of stone bridges, old residences and small museums, less crowded than Suzhou's water towns.",
        es: "Un tranquilo pueblo de canales con puentes de piedra, casas antiguas y pequeños museos, menos concurrido que los de Suzhou.",
        ja: "石橋、古民家、小さな博物館がある静かな水郷。蘇州の水郷より空いています。",
        ko: "돌다리, 옛 가옥, 작은 박물관이 있는 조용한 수향. 쑤저우 수향보다 한적합니다.",
        fr: "Une ville d'eau tranquille avec ponts de pierre, vieilles demeures et petits musées, moins fréquentée que celles de Suzhou.",
        de: "Eine ruhige Kanaltstadt mit Steinbrücken, alten Häusern und kleinen Museen, weniger überlaufen als Suzhous Wasserstädte.",
        ru: "Тихий канальный городок с каменными мостами, старыми домами и музеями, менее людный, чем водные города Сучжоу.",
        ar: "بلدة قنوات هادئة بجسور حجرية ومنازل قديمة ومتاحف صغيرة، أقل ازدحاماً من مدن سوتشو المائية."
      }
    },
    {
      id: "yixing-bamboo-sea", zh: "宜兴竹海", kind: "mountain", palette: "jade", hours: 4, ticket: "¥90",
      photos: ["/uploads/real/bamboo-sea-1.jpg", "/uploads/real/bamboo-sea-2.jpg", "/uploads/real/bamboo-sea-3.jpg", "/uploads/real/bamboo-sea-4.jpg", "/uploads/real/bamboo-sea-5.jpg", "/uploads/real/bamboo-sea-6.jpg", "/uploads/real/bamboo-sea-7.jpg", "/uploads/real/bamboo-sea-8.jpg", "/uploads/real/bamboo-sea-9.jpg", "/uploads/real/bamboo-sea-10.jpg", "/uploads/real/bamboo-sea-11.jpg", "/uploads/real/bamboo-sea-12.jpg", "/uploads/real/bamboo-sea-13.jpg", "/uploads/real/bamboo-sea-14.jpg", "/uploads/real/bamboo-sea-15.jpg", "/uploads/real/bamboo-sea-16.jpg", "/uploads/real/bamboo-sea-17.jpg", "/uploads/real/bamboo-sea-18.jpg", "/uploads/real/bamboo-sea-19.jpg", "/uploads/real/bamboo-sea-20.jpg"], photoCredit: "Bing Images",
      name: { en: "Yixing Bamboo Sea", es: "Mar de Bambú de Yixing", ja: "宜興竹海", ko: "이싱 죽해", fr: "Mer de bambous de Yixing", de: "Yixing-Bambusmeer", ru: "Бамбуковое море Исин", ar: "بحر الخيزران في ييشينغ" },
      blurb: {
        en: "A vast bamboo forest with walking trails, cable cars and hilltop views, about an hour from Wuxi.",
        es: "Un vasto bosque de bambú con senderos, teleférico y vistas desde la colina, a una hora de Wuxi.",
        ja: "広大な竹林。遊歩道、ロープウェイ、丘の上の眺めがあり、無錫から約1時間です。",
        ko: "광대한 대나무 숲. 산책로, 케이블카, 언덕 전망이 있으며 우시에서 약 1시간.",
        fr: "Une vaste forêt de bambous avec sentiers, téléphérique et vues depuis les collines, à une heure de Wuxi.",
        de: "Ein riesiger Bambuswald mit Wanderwegen, Seilbahn und Hügelblick, etwa eine Stunde von Wuxi.",
        ru: "Огромный бамбуковый лес с тропами, канатной дорогой и видом с холмов, примерно в часе от Уси.",
        ar: "غابة خيزران واسعة بممرات مشي وتلفريك وإطلالات من التلال، على بعد نحو ساعة من ووشي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "lingshan-buddha", hours: 2.5, transport: "taxi" },
      { id: "nianhua-bay", hours: 3, transport: "walk" }
    ] },
    { stops: [
      { id: "yuantouzhu", hours: 3, transport: "taxi" },
      { id: "nanchang-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "xihui-park", hours: 2, transport: "taxi" },
      { id: "huishan-ancient-town", hours: 2, transport: "walk" },
      { id: "dangkou-ancient-town", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "yixing-bamboo-sea", hours: 4, transport: "taxi" }] }
  ];
})();
