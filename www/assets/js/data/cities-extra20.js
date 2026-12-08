/* Xuzhou expansion: four popular attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xuzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "hubushan", zh: "户部山—回龙窝", kind: "lane", palette: "clay", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/hubushan-1.jpg", "/uploads/real/hubushan-2.jpg", "/uploads/real/hubushan-3.jpg", "/uploads/real/hubushan-4.jpg", "/uploads/real/hubushan-5.jpg", "/uploads/real/hubushan-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Hubushan & Huilongwo", es: "Hubushan y Huilongwo", ja: "戸部山・回龍窩", ko: "후부산·후이룽워", fr: "Hubushan et Huilongwo", de: "Hubushan und Huilongwo", ru: "Хубушань и Хуэйлунво", ar: "هوبوشان وهويلونغوو" },
      blurb: {
        en: "A hillside quarter of Ming and Qing courtyard houses and stone lanes, linked to the nearby Huilongwo historic block with cafés and evening lights.",
        es: "Un barrio en una colina con casas de patio Ming y Qing y callejones de piedra, junto al histórico bloque de Huilongwo con cafés y luces nocturnas.",
        ja: "徐州中心部の丘にある明・清の四合院と石畳の路地。カフェや夜の灯りが楽しめる回龍窩歴史街区に隣接します。",
        ko: "쉬저우 중심 언덕의 명·청 안뜰 집과 돌길. 카페와 야경이 있는 후이룽워 역사 지구와 이어집니다.",
        fr: "Un quartier sur une colline avec des maisons à cour Ming et Qing et des ruelles de pierre, proche du quartier historique de Huilongwo, ses cafés et ses lumières du soir.",
        de: "Ein Hügelviertel mit Hofhäusern aus Ming und Qing und Steingassen, nahe dem historischen Huilongwo-Viertel mit Cafés und Abendbeleuchtung.",
        ru: "Квартал на холме с дворовыми домами эпох Мин и Цин и каменными переулками, рядом с историческим кварталом Хуэйлунво с кафе и вечерней подсветкой.",
        ar: "حي على تل بمنازل فناء من عهدي مينغ وتشينغ وأزقة حجرية، قريب من حي هويلونغوو التاريخي بالمقاهي والإضاءة المسائية."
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
    },
    {
      id: "yunlong-mountain", zh: "云龙山", kind: "mountain", palette: "jade", hours: 2, ticket: "free",
      photos: ["/uploads/real/yunlong-mountain-1.jpg", "/uploads/real/yunlong-mountain-2.jpg", "/uploads/real/yunlong-mountain-3.jpg", "/uploads/real/yunlong-mountain-4.jpg", "/uploads/real/yunlong-mountain-5.jpg", "/uploads/real/yunlong-mountain-6.jpg"], photoCredit: "360 Images",
      name: { en: "Yunlong Mountain", es: "Montaña Yunlong", ja: "雲龍山", ko: "윈룽산", fr: "Mont Yunlong", de: "Yunlong-Berg", ru: "Гора Юньлун", ar: "جبل يونلونغ" },
      blurb: {
        en: "A wooded hill beside Yunlong Lake with stone steps, pavilions, Xinghua Temple and wide views over the lake and city.",
        es: "Una colina boscosa junto al lago Yunlong con escaleras de piedra, pabellones, el Templo Xinghua y amplias vistas del lago y la ciudad.",
        ja: "雲龍湖のそばの森の丘。石段、東屋、興化寺、湖と街の眺めがあります。",
        ko: "윈룽호 옆 숲이 우거진 언덕. 돌계단, 정자, 싱화사, 호수와 도시 전망이 있습니다.",
        fr: "Une colline boisée au bord du lac Yunlong avec escaliers de pierre, pavillons, temple Xinghua et vues sur le lac et la ville.",
        de: "Ein bewaldeter Hügel am Yunlong-See mit Steintreppen, Pavillons, Xinghua-Tempel und Blick über See und Stadt.",
        ru: "Лесистый холм у озера Юньлун с каменными ступенями, павильонами, храмом Синхуа и видом на озеро и город.",
        ar: "تل حرجي بجانب بحيرة يونلونغ بدرجات حجرية وأجنحة ومعبد شينغهوا وإطلالات على البحيرة والمدينة."
      }
    },
    {
      id: "yaowan-ancient-town", zh: "窑湾古镇", kind: "water", palette: "dusk", hours: 2.5, ticket: "¥60",
      photos: ["/uploads/real/yaowan-town-1.jpg", "/uploads/real/yaowan-town-2.jpg", "/uploads/real/yaowan-town-3.jpg", "/uploads/real/yaowan-town-4.jpg", "/uploads/real/yaowan-town-5.jpg", "/uploads/real/yaowan-town-6.jpg", "/uploads/real/yaowan-town-7.jpg", "/uploads/real/yaowan-town-8.jpg", "/uploads/real/yaowan-town-9.jpg", "/uploads/real/yaowan-town-10.jpg"], photoCredit: "360 Images",
      name: { en: "Yaowan Ancient Town", es: "Ciudad Antigua de Yaowan", ja: "窯湾古鎮", ko: "야오완 고진", fr: "Vieille ville de Yaowan", de: "Altstadt Yaowan", ru: "Древний город Яовань", ar: "بلدة ياوان القديمة" },
      blurb: {
        en: "A canal port town in Pizhou with old streets, guild halls, stone bridges and lantern-lit evenings beside the Grand Canal.",
        es: "Un pueblo portuario del canal en Pizhou con calles antiguas, salones gremiales, puentes de piedra y noches iluminadas junto al Gran Canal.",
        ja: "邳州の運河港町。古い通り、会館、石橋、大運河沿いの灯籠の夜があります。",
        ko: "피저우의 운하 항구 마을. 옛 거리, 회관, 돌다리, 대운하변의 등불 야경이 있습니다.",
        fr: "Une ville portuaire du canal à Pizhou avec vieilles rues, halls de guildes, ponts de pierre et soirées illuminées au bord du Grand Canal.",
        de: "Eine Kanalhafenstadt in Pizhou mit alten Straßen, Gildenhallen, Steinbrücken und laternenbeleuchteten Abenden am Großen Kanal.",
        ru: "Канальный портовый городок в Пичжоу со старыми улицами, гильдейскими залами, каменными мостами и вечерами с фонарями у Великого канала.",
        ar: "بلدة ميناء قنوات في بيجو بشوارع قديمة وقاعات نقابات وجسور حجرية وأمسيات مضاءة بالفوانيس على القناة الكبرى."
      }
    },
    {
      id: "han-terracotta-museum", zh: "汉兵马俑博物馆", kind: "palace", palette: "earth", hours: 1.5, ticket: "¥90",
      photos: ["/uploads/real/han-terracotta-1.jpg", "/uploads/real/han-terracotta-2.jpg", "/uploads/real/han-terracotta-3.jpg", "/uploads/real/han-terracotta-4.jpg", "/uploads/real/han-terracotta-5.jpg", "/uploads/real/han-terracotta-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Xuzhou Han Terracotta Warriors Museum", es: "Museo de los Guerreros de Terracota Han de Xuzhou", ja: "徐州漢兵馬俑博物館", ko: "쉬저우 한병마용 박물관", fr: "Musée des guerriers en terre cuite Han de Xuzhou", de: "Xuzhou-Han-Terrakotta-Armee-Museum", ru: "Музей ханьских терракотовых воинов Сюйчжоу", ar: "متحف محاربي الطين الهانيين في شوتشو" },
      blurb: {
        en: "A museum displaying ranks of miniature Han dynasty terracotta soldiers excavated at Shizishan, with original pits and finds.",
        es: "Un museo que exhibe filas de soldados de terracota en miniatura de la dinastía Han excavados en Shizishan, con fosos originales y hallazgos.",
        ja: "獅子山で出土した前漢のミニチュア兵馬俑を展示する博物館。発掘坑と出土品があります。",
        ko: "스쯔산에서 출토된 전한의 소형 병마용을 전시하는 박물관. 원형 발굴갱과 유물이 있습니다.",
        fr: "Un musée présentant des rangées de soldats en terre cuite miniatures Han excavés à Shizishan, avec fosses d'origine et objets.",
        de: "Ein Museum mit Reihen miniature Han-Terrakottasoldaten aus Shizishan, mit Originalgruben und Funden.",
        ru: "Музей с рядами миниатюрных ханьских терракотовых воинов, найденных на Шицзышань, с подлинными ямами и находками.",
        ar: "متحف يعرض صفوفاً من جنود الطين الصغيرة من عهد هان المكتشفة في شيزيشان، مع حفر أصلية وقطع أثرية."
      }
    },
    {
      id: "han-relief-museum", zh: "汉画像石艺术馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free",
      photos: ["/uploads/real/han-relief-1.jpg", "/uploads/real/han-relief-2.jpg", "/uploads/real/han-relief-3.jpg", "/uploads/real/han-relief-4.jpg"], photoCredit: "Bing Images / 360 Images",
      name: { en: "Xuzhou Han Stone Relief Museum", es: "Museo de Relieves en Piedra Han de Xuzhou", ja: "徐州漢画像石芸術館", ko: "쉬저우 한화상석 미술관", fr: "Musée des reliefs en pierre Han de Xuzhou", de: "Xuzhou-Han-Steinrelief-Museum", ru: "Музей ханьских каменных рельефов Сюйчжоу", ar: "متحف النقوش الحجرية الهانية في شوتشو" },
      blurb: {
        en: "A specialist museum of Han dynasty carved stone reliefs, showing processions, banquets, myths and everyday life.",
        es: "Un museo especializado en relieves de piedra tallados de la dinastía Han, con procesiones, banquetes, mitos y vida cotidiana.",
        ja: "前漢の画像石を専門とする博物館。行列、宴会、神話、日常生活が描かれています。",
        ko: "전한의 화상석을 전문으로 하는 박물관. 행렬, 연회, 신화, 일상생활을 보여줍니다.",
        fr: "Un musée spécialisé dans les reliefs de pierre Han, montrant processions, banquets, mythes et vie quotidienne.",
        de: "Ein Fachmuseum für hanzeitliche Steinreliefs mit Prozessionen, Banketten, Mythen und Alltagsszenen.",
        ru: "Специализированный музей ханьских каменных рельефов с процессиями, пирами, мифами и бытовыми сценами.",
        ar: "متحف متخصص في النقوش الحجرية من عهد هان، يعرض المواكب والمآدب والأساطير والحياة اليومية."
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
      { id: "yunlong-mountain", hours: 2, transport: "walk" },
      { id: "hubushan", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "pengzu-garden", hours: 1.5, transport: "taxi" },
      { id: "han-terracotta-museum", hours: 1.5, transport: "taxi" },
      { id: "han-relief-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "panan-lake-wetland", hours: 3, transport: "taxi" },
      { id: "yaowan-ancient-town", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
