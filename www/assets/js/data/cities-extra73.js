/* Dunhuang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "dunhuang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yangguan-pass", zh: "阳关", kind: "palace", palette: "earth", hours: 2, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Yangguan Pass", es: "Paso Yangguan", ja: "陽関", ko: "양관", fr: "Passage de Yangguan", de: "Yangguan-Pass", ru: "Застава Янгуань", ar: "ممر يانغغوان" },
      blurb: {
        en: "A Han-dynasty Silk Road frontier pass in the Gobi, with a museum, reconstructed gate and desert views.",
        es: "Un paso fronterizo Han de la Ruta de la Seda en el Gobi, con museo, puerta reconstruida y vistas al desierto.",
        ja: "ゴビ砂漠にある漢代シルクロードの関所。博物館、復元門、砂漠の眺めがあります。",
        ko: "고비 사막의 한나라 실크로드 관문. 박물관, 복원 문, 사막 전망이 있습니다.",
        fr: "Un passage frontalier Han de la Route de la Soie dans le Gobi, avec musée, porte reconstruite et vues désertiques.",
        de: "Ein Han-Grenzpass der Seidenstraße in der Gobi mit Museum, rekonstruiertem Tor und Wüstenblick.",
        ru: "Ханьская пограничная застава Шёлкового пути в Гоби с музеем, восстановленными воротами и видом на пустыню.",
        ar: "ممر حدودي من عهد هان على طريق الحرير في صحراء غوبي بمتحف وبوابة معاد بناؤها وإطلالات صحراوية."
      }
    },
    {
      id: "dunhuang-old-city", zh: "敦煌古城", kind: "palace", palette: "earth", hours: 1.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Dunhuang Old City", es: "Ciudad Antigua de Dunhuang", ja: "敦煌古城", ko: "둔황 고성", fr: "Vieille ville de Dunhuang", de: "Altstadt Dunhuang", ru: "Древний город Дуньхуан", ar: "مدينة دونهوانغ القديمة" },
      blurb: {
        en: "A film-set reconstruction of a Tang-Song desert town, with city walls, temples, shops and horse shows.",
        es: "Una reconstrucción de plató de una ciudad desértica Tang-Song, con murallas, templos, tiendas y espectáculos ecuestres.",
        ja: "唐宋の砂漠の町を再現した映画セット。城壁、寺、店、馬術ショーがあります。",
        ko: "당송 시대 사막 마을을 재현한 영화 세트. 성벽, 사원, 상점, 말 공연이 있습니다.",
        fr: "Une reconstruction de décor de film d'une ville désertique Tang-Song, avec remparts, temples, boutiques et spectacles équestres.",
        de: "Eine Filmset-Rekonstruktion einer Wüstenstadt der Tang-Song-Zeit mit Mauern, Tempeln, Läden und Pferdeshows.",
        ru: "Киношная реконструкция пустынного города эпох Тан-Сун со стенами, храмами, лавками и конными шоу.",
        ar: "إعادة بناء ديكور سينمائي لبلدة صحراوية من عهدي تانغ وسونغ بأسوار ومعابد ومتاجر وعروض خيول."
      }
    },
    {
      id: "west-thousand-buddha-caves", zh: "西千佛洞", kind: "temple", palette: "stone", hours: 1.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Western Thousand Buddha Caves", es: "Cuevas de los Mil Budas del Oeste", ja: "西千仏洞", ko: "서천불동", fr: "Grottes des Mille Bouddhas de l'Ouest", de: "Westliche Tausend-Buddha-Höhlen", ru: "Западные пещеры тысячи Будд", ar: "كهوف الألف بوذا الغربية" },
      blurb: {
        en: "A quieter group of Mogao-related cave temples in a river gorge, with Northern Wei and Tang murals.",
        es: "Un grupo más tranquilo de templos rupestres relacionados con Mogao en un cañón fluvial, con murales Wei del Norte y Tang.",
        ja: "川の峡谷にある莫高窟関連の静かな石窟群。北魏と唐の壁画があります。",
        ko: "강 협곡의 모가오 관련 조용한 석굴군. 북위와 당 벽화가 있습니다.",
        fr: "Un groupe plus calme de temples rupestres liés à Mogao dans une gorge fluviale, avec peintures Wei du Nord et Tang.",
        de: "Eine ruhigere Gruppe Mogao verwandter Höhlentempel in einer Flussschlucht mit Wandmalereien der Nördlichen Wei und Tang.",
        ru: "Более тихая группа пещерных храмов, связанных с Могао, в речном ущелье с росписями Северной Вэй и Тан.",
        ar: "مجموعة أهدأ من معابد الكهوف المرتبطة بموغاو في وادٍ نهري بلوحات وي الشمالية وتانغ."
      }
    },
    {
      id: "yulin-caves", zh: "榆林窟", kind: "temple", palette: "stone", hours: 2.5, ticket: "¥55", photos: [], photosPending: true,
      name: { en: "Yulin Caves", es: "Cuevas de Yulin", ja: "楡林窟", ko: "위린 석굴", fr: "Grottes de Yulin", de: "Yulin-Höhlen", ru: "Пещеры Юйлинь", ar: "كهوف يولين" },
      blurb: {
        en: "A remote cave-temple complex in a desert gorge east of Dunhuang, known for Tang and Western Xia murals.",
        es: "Un complejo remoto de templos rupestres en un cañón desértico al este de Dunhuang, famoso por sus murales Tang y Xia Occidental.",
        ja: "敦煌東の砂漠峡谷にある遠隔の石窟群。唐と西夏の壁画で知られます。",
        ko: "둔황 동쪽 사막 협곡의 외딴 석굴군. 당과 서하 벽화로 유명합니다.",
        fr: "Un ensemble rupestre isolé dans une gorge désertique à l'est de Dunhuang, connu pour ses peintures Tang et Xia occidentaux.",
        de: "Eine abgelegene Höhlentempelanlage in einer Wüstenschlucht östlich von Dunhuang, bekannt für Tang- und Westliche-Xia-Malereien.",
        ru: "Отдалённый пещерный комплекс в пустынном ущелье к востоку от Дуньхуана, известный росписями Тан и Западной Ся.",
        ar: "مجمع كهفي معزول في وادٍ صحراوي شرق دونهوانغ، يشتهر بلوحات تانغ وشيا الغربية."
      }
    },
    {
      id: "dunhuang-museum", zh: "敦煌博物馆", kind: "palace", palette: "earth", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Dunhuang Museum", es: "Museo de Dunhuang", ja: "敦煌博物館", ko: "둔황 박물관", fr: "Musée de Dunhuang", de: "Dunhuang-Museum", ru: "Музей Дуньхуана", ar: "متحف دونهوانغ" },
      blurb: {
        en: "A modern museum introducing Dunhuang's Silk Road history, cave art, manuscripts and local archaeology.",
        es: "Un museo moderno que presenta la historia de la Ruta de la Seda, el arte rupestre, los manuscritos y la arqueología de Dunhuang.",
        ja: "敦煌のシルクロード史、石窟芸術、写本、考古学を紹介する近代博物館。",
        ko: "둔황의 실크로드 역사, 석굴 예술, 필사본, 고고학을 소개하는 현대 박물관.",
        fr: "Un musée moderne présentant l'histoire de la Route de la Soie, l'art rupestre, les manuscrits et l'archéologie de Dunhuang.",
        de: "Ein modernes Museum zu Dunhuangs Seidenstraßen-Geschichte, Höhlenkunst, Manuskripten und Archäologie.",
        ru: "Современный музей истории Шёлкового пути, пещерного искусства, рукописей и археологии Дуньхуана.",
        ar: "متحف حديث يعرض تاريخ طريق الحرير وفن الكهوف والمخطوطات وآثار دونهوانغ."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "mogao-caves", hours: 3, transport: "taxi" },
      { id: "dunhuang-museum", hours: 1.5, transport: "taxi" },
      { id: "shazhou-night-market", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "mingsha-crescent", hours: 3, transport: "taxi" },
      { id: "dunhuang-old-city", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "yumen-pass", hours: 2, transport: "taxi" },
      { id: "yardang-geopark", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "yangguan-pass", hours: 2, transport: "taxi" },
      { id: "west-thousand-buddha-caves", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [{ id: "yulin-caves", hours: 2.5, transport: "taxi" }] }
  ];
})();
