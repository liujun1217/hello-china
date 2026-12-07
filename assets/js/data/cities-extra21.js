/* Changzhou expansion: four popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "changzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "yancheng-spring-autumn", zh: "淹城春秋乐园", kind: "park", palette: "clay", hours: 3, ticket: "¥190", photosPending: true,
      photos: ["/uploads/real/bing-cz-yancheng-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Yancheng Spring & Autumn Park", es: "Parque Yancheng de Primavera y Otoño", ja: "淹城春秋楽園", ko: "옌청 춘추원", fr: "Parc Yancheng du Printemps et de l'Automne", de: "Yancheng-Frühling-und-Herbst-Park", ru: "Парк Яньчэн «Вёсны и осени»", ar: "حديقة يانتشنغ للربيع والخريف" },
      blurb: {
        en: "A themed park around the triple-walled Yancheng site, with Spring and Autumn reenactments and rides.",
        es: "Un parque temático alrededor del yacimiento de triple muralla de Yancheng, con recreaciones y atracciones.",
        ja: "三重の城壁を持つ淹城遺跡を中心にしたテーマパーク。春秋時代の再現とアトラクションがあります。",
        ko: "삼중 성벽의 옌청 유적을 중심으로 한 테마파크. 춘추 시대 재현과 놀이기구가 있습니다.",
        fr: "Un parc à thème autour du site de Yancheng aux trois enceintes, avec reconstitutions et attractions.",
        de: "Ein Themenpark um die dreifach ummauerte Yancheng-Stätte mit Reenactments und Fahrgeschäften.",
        ru: "Тематический парк вокруг трёхстенного городища Яньчэн с реконструкциями и аттракционами.",
        ar: "حديقة موضوعات حول موقع يانتشنغ ثلاثي الأسوار، مع إعادة تمثيل وألعاب."
      }
    },
    {
      id: "fantawild-changzhou", zh: "常州嬉戏谷", kind: "park", palette: "festival", hours: 5, ticket: "¥230", photosPending: true,
      photos: ["/uploads/real/bing-cz-fantawild-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Fantawild Changzhou", es: "Fantawild Changzhou", ja: "常州ファンタワイルド", ko: "창저우 판타와일드", fr: "Fantawild Changzhou", de: "Fantawild Changzhou", ru: "Фантавильд Чанчжоу", ar: "فانتاويلد تشانغتشو" },
      blurb: {
        en: "A large theme park with roller coasters, water rides and cartoon-themed zones for families.",
        es: "Un gran parque temático con montañas rusas, atracciones acuáticas y zonas de dibujos animados.",
        ja: "ジェットコースター、ウォーターライド、アニメゾーンがある大型テーマパーク。",
        ko: "롤러코스터, 물놀이, 만화 테마 구역이 있는 대형 테마파크.",
        fr: "Un grand parc à thème avec montagnes russes, attractions aquatiques et zones de dessins animés.",
        de: "Ein großer Freizeitpark mit Achterbahnen, Wasserattraktionen und Cartoon-Bereichen.",
        ru: "Большой тематический парк с американскими горками, водными аттракционами и мультяшными зонами.",
        ar: "حديقة موضوعات كبيرة بأفعوانيات وألعاب مائية ومناطق كرتونية."
      }
    },
    {
      id: "tianmu-lake", zh: "天目湖", kind: "water", palette: "jade", hours: 4, ticket: "¥120", photosPending: true,
      photos: ["/uploads/real/bing-cz-tianmu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Tianmu Lake", es: "Lago Tianmu", ja: "天目湖", ko: "톈무호", fr: "Lac Tianmu", de: "Tianmu-See", ru: "Озеро Тяньму", ar: "بحيرة تيانمو" },
      blurb: {
        en: "A scenic lake in Liyang with boat trips, bamboo hills and the famous fish-head soup.",
        es: "Un lago pintoresco en Liyang con paseos en barco, colinas de bambú y la famosa sopa de cabeza de pescado.",
        ja: "溧陽の景勝湖。遊覧船、竹の丘、名物の魚頭スープがあります。",
        ko: "리양의 경치 좋은 호수. 유람선, 대나무 언덕, 유명한 어두탕이 있습니다.",
        fr: "Un lac pittoresque à Liyang avec bateaux, collines de bambous et la célèbre soupe de tête de poisson.",
        de: "Ein malerischer See in Liyang mit Bootsfahrten, Bambushügeln und der berühmten Fischkopfsuppe.",
        ru: "Живописное озеро в Лияне с лодками, бамбуковыми холмами и знаменитым супом из рыбьей головы.",
        ar: "بحيرة خلابة في لييانغ برحلات قوارب وتلال خيزران وحساء رأس السمك الشهير."
      }
    },
    {
      id: "changzhou-museum", zh: "常州博物馆", kind: "palace", palette: "mist", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-cz-museum-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Changzhou Museum", es: "Museo de Changzhou", ja: "常州博物館", ko: "창저우 박물관", fr: "Musée de Changzhou", de: "Changzhou-Museum", ru: "Музей Чанчжоу", ar: "متحف تشانغتشو" },
      blurb: {
        en: "A modern museum of local archaeology, calligraphy and folk culture, beside the civic centre.",
        es: "Un museo moderno de arqueología local, caligrafía y cultura popular, junto al centro cívico.",
        ja: "地域の考古、書道、民俗文化を紹介する近代博物館。市民センターのそばです。",
        ko: "지역 고고학, 서예, 민속 문화를 다루는 현대 박물관. 시민센터 옆에 있습니다.",
        fr: "Un musée moderne d'archéologie locale, de calligraphie et de culture populaire, près du centre civique.",
        de: "Ein modernes Museum für lokale Archäologie, Kalligrafie und Volkskultur beim Bürgerzentrum.",
        ru: "Современный музей местной археологии, каллиграфии и народной культуры у гражданского центра.",
        ar: "متحف حديث للآثار المحلية والخط والثقافة الشعبية، بجوار المركز المدني."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "china-dinosaur-park", hours: 4, transport: "taxi" },
      { id: "tianning-temple", hours: 1.5, transport: "taxi" },
      { id: "qingguo-lane", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "yancheng-spring-autumn", hours: 3, transport: "taxi" },
      { id: "changzhou-museum", hours: 2, transport: "metro" }
    ] },
    { stops: [{ id: "tianmu-lake", hours: 4, transport: "taxi" }] },
    { stops: [{ id: "fantawild-changzhou", hours: 5, transport: "taxi" }] }
  ];
})();
