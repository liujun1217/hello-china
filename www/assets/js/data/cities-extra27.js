/* Yangzhou expansion: three attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yangzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "he-garden", zh: "何园", kind: "garden", palette: "jade", hours: 1.5, ticket: "¥45", photosPending: true,
      photos: ["/uploads/real/bing-yz-he-2.jpg"], photoCredit: "Bing Images",
      name: { en: "He Garden", es: "Jardín He", ja: "何園", ko: "허위안", fr: "Jardin He", de: "He-Garten", ru: "Сад Хэ", ar: "حديقة هي" },
      blurb: {
        en: "A late-Qing garden residence with two-storey covered corridors, rockeries and a water pavilion.",
        es: "Una residencia-jardín de finales de Qing con corredores cubiertos de dos pisos, rocallas y un pabellón sobre el agua.",
        ja: "清末の庭園邸宅。二階建ての回廊、築山、水亭があります。",
        ko: "청 말의 정원 저택. 2층 복도, 기암, 수상 정자가 있습니다.",
        fr: "Une demeure-jardin de la fin des Qing avec corridors couverts à deux niveaux, rocailles et pavillon sur l'eau.",
        de: "Eine Gartenresidenz der späten Qing-Zeit mit zweistöckigen Wandelgängen, Felsgrotten und Wasserpavillon.",
        ru: "Усадьба-сад поздней Цин с двухэтажными крытыми галереями, скалами и павильоном на воде.",
        ar: "بيت حديقة من أواخر عهد تشينغ بممرات مسقوفة من طابقين وصخور وجناح مائي."
      }
    },
    {
      id: "daming-temple", zh: "大明寺", kind: "temple", palette: "gold", hours: 1.5, ticket: "¥45", photosPending: true,
      photos: ["/uploads/real/bing-yz-daming-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Daming Temple", es: "Templo Daming", ja: "大明寺", ko: "다밍사", fr: "Temple Daming", de: "Daming-Tempel", ru: "Храм Дамин", ar: "معبد دامنغ" },
      blurb: {
        en: "A historic Buddhist temple with a nine-storey pagoda, gardens and views over Slender West Lake.",
        es: "Un templo budista histórico con una pagoda de nueve pisos, jardines y vistas al Lago Oeste Delgado.",
        ja: "九重塔、庭園、痩西湖の眺めがある歴史ある仏教寺院。",
        ko: "9층 탑, 정원, 슬림 웨스트레이크 전망이 있는 유서 깊은 불교 사원.",
        fr: "Un temple bouddhiste historique avec une pagode de neuf étages, des jardins et une vue sur le lac de l'Ouest.",
        de: "Ein historischer buddhistischer Tempel mit neunstöckiger Pagode, Gärten und Blick auf den Westsee.",
        ru: "Исторический буддийский храм с девятиярусной пагодой, садами и видом на Западное озеро.",
        ar: "معبد بوذي تاريخي بمعبد من تسعة طوابق وحدائق وإطلالات على البحيرة الغربية."
      }
    },
    {
      id: "grand-canal-museum-yangzhou", zh: "扬州中国大运河博物馆", kind: "palace", palette: "mist", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-yz-canalmuseum-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Grand Canal Museum", es: "Museo del Gran Canal", ja: "中国大運河博物館", ko: "대운하 박물관", fr: "Musée du Grand Canal", de: "Großer-Kanal-Museum", ru: "Музей Великого канала", ar: "متحف القناة الكبرى" },
      blurb: {
        en: "A modern museum telling the story of the Grand Canal, with maps, models and immersive displays.",
        es: "Un museo moderno sobre la historia del Gran Canal, con mapas, maquetas y exposiciones inmersivas.",
        ja: "大運河の歴史を伝える近代博物館。地図、模型、没入型展示があります。",
        ko: "대운하의 역사를 담은 현대 박물관. 지도, 모형, 몰입형 전시가 있습니다.",
        fr: "Un musée moderne consacré au Grand Canal, avec cartes, maquettes et présentations immersives.",
        de: "Ein modernes Museum über den Großen Kanal mit Karten, Modellen und immersiven Ausstellungen.",
        ru: "Современный музей истории Великого канала с картами, моделями и иммерсивными экспозициями.",
        ar: "متحف حديث يروي تاريخ القناة الكبرى، بخرائط ومجسمات وعروض تفاعلية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "slender-west-lake", hours: 3, transport: "walk" },
      { id: "geyuan-garden", hours: 1.5, transport: "taxi" },
      { id: "dongguan-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "he-garden", hours: 1.5, transport: "taxi" },
      { id: "daming-temple", hours: 1.5, transport: "taxi" },
      { id: "grand-canal-museum-yangzhou", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
