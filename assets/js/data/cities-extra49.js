/* Xining expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "xining";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "chaka-salt-lake", zh: "茶卡盐湖", kind: "water", palette: "mist", hours: 4, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-xn-chaka-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Chaka Salt Lake", es: "Lago Salado de Chaka", ja: "茶卡塩湖", ko: "차카 소금호수", fr: "Lac salé de Chaka", de: "Chaka-Salzsee", ru: "Соляное озеро Чака", ar: "بحيرة تشاكا المالحة" },
      blurb: {
        en: "A shallow salt lake that mirrors the sky, reached by a small tourist train across the white flats.",
        es: "Un lago salado poco profundo que refleja el cielo, al que se llega en un pequeño tren turístico.",
        ja: "空を映す浅い塩湖。白い湖面をミニ列車で渡ります。",
        ko: "하늘을 비추는 얕은 소금호수. 하얀 염전을 작은 관광 열차로 건넙니다.",
        fr: "Un lac salé peu profond qui reflète le ciel, accessible par un petit train touristique.",
        de: "Ein flacher Salzsee, der den Himmel spiegelt, erreichbar mit einem kleinen Touristenzug.",
        ru: "Мелкое соляное озеро, отражающее небо; к нему ведёт небольшой туристический поезд.",
        ar: "بحيرة ملحية ضحلة تعكس السماء، يُوصل إليها بقطار سياحي صغير."
      }
    },
    {
      id: "qinghai-museum", zh: "青海省博物馆", kind: "palace", palette: "stone", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-xn-museum-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Qinghai Museum", es: "Museo de Qinghai", ja: "青海省博物館", ko: "칭하이성 박물관", fr: "Musée du Qinghai", de: "Qinghai-Museum", ru: "Музей Цинхая", ar: "متحف تشينغهاي" },
      blurb: {
        en: "A museum of Qinghai's plateau cultures, prehistoric pottery, Tibetan thangkas and Silk Road finds.",
        es: "Un museo de las culturas de la meseta de Qinghai, cerámica prehistórica, thangkas tibetanas y hallazgos de la Ruta de la Seda.",
        ja: "青海高原の文化、先史土器、チベットのタンカ、シルクロードの遺物の博物館。",
        ko: "칭하이 고원 문화, 선사 도기, 티베트 탕카, 실크로드 유물 박물관.",
        fr: "Un musée des cultures du plateau du Qinghai, poteries préhistoriques, thangkas tibétains et trouvailles de la Route de la Soie.",
        de: "Ein Museum der Hochebenenkulturen Qinghais, prähistorischer Keramik, tibetischer Thangkas und Seidenstraßenfunde.",
        ru: "Музей культур Цинхайского нагорья, доисторической керамики, тибетских тханок и находок Шёлкового пути.",
        ar: "متحف لثقافات هضبة تشينغهاي والفخار ما قبل التاريخ وثانغكا التبتية واكتشافات طريق الحرير."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "kumbum-monastery", hours: 2.5, transport: "taxi" },
      { id: "qinghai-museum", hours: 2, transport: "taxi" },
      { id: "dongguan-mosque", hours: 1, transport: "walk" }
    ] },
    { stops: [
      { id: "qinghai-lake", hours: 3, transport: "taxi" },
      { id: "chaka-salt-lake", hours: 4, transport: "taxi" }
    ] }
  ];
})();
