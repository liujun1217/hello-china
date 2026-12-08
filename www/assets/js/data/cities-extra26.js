/* Yancheng expansion: three attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yancheng";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "holland-flower-sea", zh: "荷兰花海", kind: "garden", palette: "rose", hours: 2.5, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-yc-holland-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Holland Flower Sea", es: "Mar de Flores de Holanda", ja: "オランダ花海", ko: "네덜란드 꽃바다", fr: "Mer de fleurs de Hollande", de: "Holland-Blumenmeer", ru: "Голландское цветочное море", ar: "بحر زهور هولندا" },
      blurb: {
        en: "A Dutch-style flower park with tulip fields, windmills, canals and seasonal displays.",
        es: "Un parque floral de estilo holandés con campos de tulipanes, molinos, canales y exposiciones de temporada.",
        ja: "チューリップ畑、風車、運河、季節の花展示があるオランダ風の花公園。",
        ko: "튤립밭, 풍차, 운하, 계절 꽃 전시가 있는 네덜란드풍 꽃 공원.",
        fr: "Un parc floral de style hollandais avec champs de tulipes, moulins, canaux et expositions saisonnières.",
        de: "Ein Blumengarten im Holland-Stil mit Tulpenfeldern, Windmühlen, Kanälen und Saisonschauen.",
        ru: "Цветочный парк в голландском стиле с тюльпанами, мельницами, каналами и сезонными выставками.",
        ar: "حديقة زهور على الطراز الهولندي بحقول توليب وطواحين وقنوات وعروض موسمية."
      }
    },
    {
      id: "huanghai-forest-park", zh: "黄海森林公园", kind: "garden", palette: "jade", hours: 3, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-yc-forest-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Huanghai Forest Park", es: "Parque Forestal de Huanghai", ja: "黄海森林公園", ko: "황해 삼림공원", fr: "Parc forestier de Huanghai", de: "Huanghai-Waldpark", ru: "Лесной парк Хуанхай", ar: "حديقة غابة هوانغهاي" },
      blurb: {
        en: "A vast coastal forest of pine and metasequoia, with boardwalks, cycling paths and quiet picnic areas.",
        es: "Un vasto bosque costero de pinos y metasecuoyas, con pasarelas, carriles para bicicletas y zonas de picnic.",
        ja: "松とメタセコイアの広大な海岸林。木道、サイクリングコース、静かなピクニックエリアがあります。",
        ko: "소나무와 메타세쿼이아의 광대한 해안 숲. 나무 산책로, 자전거길, 조용한 피크닉 구역이 있습니다.",
        fr: "Une vaste forêt côtière de pins et de métaséquoias, avec passerelles, pistes cyclables et aires de pique-nique.",
        de: "Ein riesiger Küstenwald aus Kiefern und Urweltmammutbäumen mit Stegen, Radwegen und ruhigen Picknickplätzen.",
        ru: "Огромный прибрежный лес сосен и метасеквой с настилами, велодорожками и тихими местами для пикника.",
        ar: "غابة ساحلية واسعة من الصنوبر والميتاسكويا، بممرات خشبية ومسارات دراجات ومناطق تنزه هادئة."
      }
    },
    {
      id: "new-fourth-army-memorial", zh: "新四军纪念馆", kind: "palace", palette: "stone", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-yc-army-3.jpg"], photoCredit: "Bing Images",
      name: { en: "New Fourth Army Memorial", es: "Memorial del Nuevo Cuarto Ejército", ja: "新四軍記念館", ko: "신사군 기념관", fr: "Mémorial de la Nouvelle Quatrième Armée", de: "Gedenkstätte der Neuen Vierten Armee", ru: "Мемориал Новой четвёртой армии", ar: "نصب الجيش الرابع الجديد" },
      blurb: {
        en: "A museum and memorial hall documenting the New Fourth Army's wartime history in Jiangsu.",
        es: "Un museo y sala conmemorativa sobre la historia del Nuevo Cuarto Ejército en Jiangsu.",
        ja: "江蘇における新四軍の戦時史を伝える博物館・記念館。",
        ko: "장쑤에서 신사군의 전시 역사를 다루는 박물관·기념관.",
        fr: "Un musée et un mémorial consacrés à l'histoire de la Nouvelle Quatrième Armée au Jiangsu.",
        de: "Ein Museum und eine Gedenkhalle zur Kriegsgeschichte der Neuen Vierten Armee in Jiangsu.",
        ru: "Музей и мемориальный зал, посвящённые военной истории Новой четвёртой армии в Цзянсу.",
        ar: "متحف وقاعة تذكارية توثق تاريخ الجيش الرابع الجديد في جيانغسو."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "yancheng-reserve", hours: 3, transport: "taxi" },
      { id: "xixi-ancient-town", hours: 1.5, transport: "taxi" },
      { id: "new-fourth-army-memorial", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dazong-lake", hours: 2.5, transport: "taxi" },
      { id: "holland-flower-sea", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "huanghai-forest-park", hours: 3, transport: "taxi" }] }
  ];
})();
