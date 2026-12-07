/* Xuzhou expansion: four popular attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xuzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "hubushan", zh: "户部山古民居", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xz-hubushan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Hubushan Ancient Dwellings", es: "Viviendas Antiguas de Hubushan", ja: "戸部山古民居", ko: "후부산 고민가", fr: "Demeures anciennes de Hubushan", de: "Alte Wohnhäuser am Hubushan", ru: "Старые дома Хубушани", ar: "منازل هوبوشان القديمة" },
      blurb: {
        en: "A hillside quarter of Ming and Qing courtyard houses, stone lanes and small museums in central Xuzhou.",
        es: "Un barrio en una colina con casas de patio Ming y Qing, callejones de piedra y pequeños museos en el centro de Xuzhou.",
        ja: "徐州中心部の丘にある明・清の四合院、石畳の路地、小さな博物館の街区。",
        ko: "쉬저우 중심 언덕의 명·청 안뜰 집, 돌길, 작은 박물관 지구.",
        fr: "Un quartier sur une colline avec des maisons à cour Ming et Qing, des ruelles de pierre et de petits musées au centre de Xuzhou.",
        de: "Ein Hügelviertel mit Hofhäusern aus Ming und Qing, Steingassen und kleinen Museen im Zentrum von Xuzhou.",
        ru: "Квартал на холме с дворовыми домами эпох Мин и Цин, каменными переулками и музеями в центре Сюйчжоу.",
        ar: "حي على تل بمنازل فناء من عهدي مينغ وتشينغ وأزقة حجرية ومتاحف صغيرة وسط شوتشو."
      }
    },
    {
      id: "pengzu-garden", zh: "彭祖园", kind: "garden", palette: "jade", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xz-pengzu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Pengzu Garden", es: "Jardín Pengzu", ja: "彭祖園", ko: "펑쭈 공원", fr: "Jardin Pengzu", de: "Pengzu-Garten", ru: "Сад Пэнцзу", ar: "حديقة بنغزو" },
      blurb: {
        en: "A landscaped memorial park honouring the legendary long-lived sage Pengzu, with halls, lakes and gardens.",
        es: "Un parque conmemorativo ajardinado dedicado al legendario sabio longevo Pengzu, con salones, lagos y jardines.",
        ja: "長寿で知られる伝説の賢人・彭祖を祀る公園。殿舎、湖、庭園があります。",
        ko: "장수한 전설적 현인 펑쭈를 기리는 조경 공원. 전각, 호수, 정원이 있습니다.",
        fr: "Un parc paysager en hommage au légendaire sage longévif Pengzu, avec salles, lacs et jardins.",
        de: "Ein landschaftlich gestalteter Gedenkpark für den legendären langlebigen Weisen Pengzu mit Hallen, Seen und Gärten.",
        ru: "Ландшафтный мемориальный парк в честь легендарного долгожителя Пэнцзу с залами, озёрами и садами.",
        ar: "حديقة تذكارية منسقة تكريماً للحكيم الأسطوري بنغزو، بها قاعات وبحيرات وحدائق."
      }
    },
    {
      id: "shizishan-chu-tomb", zh: "狮子山楚王陵", kind: "palace", palette: "stone", hours: 2, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-xz-shizishan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Shizishan Chu King Mausoleum", es: "Mausoleo del Rey Chu de Shizishan", ja: "獅子山楚王陵", ko: "스쯔산 초왕릉", fr: "Mausolée du roi Chu de Shizishan", de: "Chu-Königsgrab am Shizishan", ru: "Мавзолей чуского вана на Шицзышань", ar: "ضريح ملك تشو في شيزيشان" },
      blurb: {
        en: "A Western Han royal tomb cut into the hill, with a museum of jade, terracotta figures and excavation finds.",
        es: "Una tumba real Han Occidental excavada en la colina, con un museo de jade, figuras de terracota y hallazgos.",
        ja: "丘を削って造られた前漢の王墓。玉器、陶俑、発掘品の博物館があります。",
        ko: "언덕을 깎아 만든 전한 왕릉. 옥기, 도용, 발굴품 박물관이 있습니다.",
        fr: "Une tombe royale des Han occidentaux creusée dans la colline, avec un musée de jade, de figurines et de fouilles.",
        de: "Ein in den Hügel gehauenes Königsgrab der Westlichen Han mit Museum für Jade, Tonfiguren und Funde.",
        ru: "Царская гробница Западной Хань, вырубленная в холме, с музеем нефрита, терракотовых фигур и находок.",
        ar: "ضريح ملكي من هان الغربية منقور في التل، مع متحف لليشم وتماثيل الطين والاكتشافات."
      }
    },
    {
      id: "panan-lake-wetland", zh: "潘安湖湿地", kind: "water", palette: "jade", hours: 3, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xz-panan-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Pan'an Lake Wetland", es: "Humedal del Lago Pan'an", ja: "潘安湖湿地", ko: "판안호 습지", fr: "Zone humide du lac Pan'an", de: "Pan'an-See-Feuchtgebiet", ru: "Водно-болотные угодья озера Паньань", ar: "مستنقعات بحيرة بانآن" },
      blurb: {
        en: "A reclaimed coal-mining area turned wetland park, with boardwalks, boat rides and birdlife.",
        es: "Una antigua zona minera convertida en parque de humedales, con pasarelas, paseos en barco y aves.",
        ja: "炭鉱跡を再生した湿地公園。木道、ボート、野鳥が楽しめます。",
        ko: "탄광 지역을 재생한 습지 공원. 나무 산책로, 보트, 물새가 있습니다.",
        fr: "Une ancienne zone minière reconvertie en parc de zones humides, avec passerelles, bateaux et oiseaux.",
        de: "Ein ehemaliges Kohlebergbaugebiet, heute Feuchtpark mit Stegen, Booten und Vogelwelt.",
        ru: "Бывший угольный район, превращённый в парк водно-болотных угодий с настилами, лодками и птицами.",
        ar: "منطقة تعدين فحم سابقة تحولت إلى حديقة مستنقعات بممرات خشبية وقوارب وطيور."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "guishan-han-tomb", hours: 2, transport: "taxi" },
      { id: "shizishan-chu-tomb", hours: 2, transport: "taxi" },
      { id: "xuzhou-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "yunlong-lake", hours: 2, transport: "walk" },
      { id: "hubushan", hours: 1.5, transport: "taxi" },
      { id: "pengzu-garden", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "panan-lake-wetland", hours: 3, transport: "taxi" }] }
  ];
})();
