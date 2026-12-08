/* Zhenjiang expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhenjiang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "zhenjiang-museum", zh: "镇江博物馆", kind: "palace", palette: "mist", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-zj-museum-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Zhenjiang Museum", es: "Museo de Zhenjiang", ja: "鎮江博物館", ko: "전장 박물관", fr: "Musée de Zhenjiang", de: "Zhenjiang-Museum", ru: "Музей Чжэньцзяна", ar: "متحف تشنجيانغ" },
      blurb: {
        en: "A museum of local archaeology, porcelain and calligraphy beside the old British consulate.",
        es: "Un museo de arqueología local, porcelana y caligrafía junto al antiguo consulado británico.",
        ja: "旧イギリス領事館のそばにある、地域の考古、陶磁器、書道の博物館。",
        ko: "옛 영국 영사관 옆의 지역 고고학, 도자기, 서예 박물관.",
        fr: "Un musée d'archéologie locale, de porcelaine et de calligraphie près de l'ancien consulat britannique.",
        de: "Ein Museum für lokale Archäologie, Porzellan und Kalligrafie beim alten britischen Konsulat.",
        ru: "Музей местной археологии, фарфора и каллиграфии рядом со старым британским консульством.",
        ar: "متحف للآثار المحلية والخزف والخط بجوار القنصلية البريطانية القديمة."
      }
    },
    {
      id: "maoshan", zh: "茅山", kind: "mountain", palette: "mist", hours: 4, ticket: "¥100",
      photos: ["/uploads/real/maoshan-1.jpg", "/uploads/real/maoshan-2.jpg", "/uploads/real/maoshan-3.jpg", "/uploads/real/maoshan-4.jpg", "/uploads/real/maoshan-5.jpg", "/uploads/real/maoshan-6.jpg"], photoCredit: "Bing Images",
      name: { en: "Mount Mao", es: "Monte Mao", ja: "茅山", ko: "마오산", fr: "Mont Mao", de: "Mao-Berg", ru: "Гора Маошань", ar: "جبل ماو" },
      blurb: {
        en: "A Taoist mountain in Jurong with temples, forest trails and views over the Jiangnan countryside.",
        es: "Una montaña taoísta en Jurong con templos, senderos forestales y vistas al campo de Jiangnan.",
        ja: "句容の道教の山。寺、森林遊歩道、江南の田園風景があります。",
        ko: "쥐룽의 도교 산. 사원, 숲길, 장난 시골 풍경이 있습니다.",
        fr: "Une montagne taoïste à Jurong avec temples, sentiers forestiers et vues sur la campagne du Jiangnan.",
        de: "Ein daoistischer Berg in Jurong mit Tempeln, Waldwegen und Blick auf die Jiangnan-Landschaft.",
        ru: "Даосская гора в Жугуне с храмами, лесными тропами и видами на сельский Цзяннань.",
        ar: "جبل طاوي في جورونغ بمعابد وممرات غابات وإطلالات على ريف جيانغنان."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jinshan-temple", hours: 2, transport: "walk" },
      { id: "beigu-mountain", hours: 1.5, transport: "walk" },
      { id: "xijin-ferry", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "zhenjiang-museum", hours: 1.5, transport: "taxi" }] },
    { stops: [{ id: "maoshan", hours: 4, transport: "taxi" }] }
  ];
})();
