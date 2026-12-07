/* Shijiazhuang expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "shijiazhuang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "xibaipo", zh: "西柏坡", kind: "palace", palette: "stone", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sjz-xibaipo-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Xibaipo", es: "Xibaipo", ja: "西柏坡", ko: "시바이포", fr: "Xibaipo", de: "Xibaipo", ru: "Сибайпо", ar: "شي باي بو" },
      blurb: {
        en: "A mountain village and revolutionary memorial site, with original headquarters, exhibitions and valley views.",
        es: "Un pueblo de montaña y memorial revolucionario, con cuarteles originales, exposiciones y vistas al valle.",
        ja: "山あいの村と革命記念地。旧本部、展示、渓谷の眺めがあります。",
        ko: "산간 마을과 혁명 기념지. 옛 본부, 전시, 계곡 전망이 있습니다.",
        fr: "Un village de montagne et un mémorial révolutionnaire, avec quartiers généraux, expositions et vues sur la vallée.",
        de: "Ein Bergdorf und revolutionäre Gedenkstätte mit Originalquartieren, Ausstellungen und Talblick.",
        ru: "Горная деревня и революционный мемориал с историческими штабами, экспозициями и видом на долину.",
        ar: "قرية جبلية ونصب تذكاري ثوري، بمقرات أصلية ومعارض وإطلالات على الوادي."
      }
    },
    {
      id: "cangyan-mountain", zh: "苍岩山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥70", photosPending: true,
      photos: ["/uploads/real/bing-sjz-cangyan-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Cangyan Mountain", es: "Monte Cangyan", ja: "蒼岩山", ko: "창옌산", fr: "Mont Cangyan", de: "Cangyan-Berg", ru: "Гора Цанъянь", ar: "جبل تسانغيان" },
      blurb: {
        en: "A dramatic gorge of cliffs, temples and the Bridge-Tower Hall, a favourite spot for photographers.",
        es: "Un desfiladero espectacular de acantilados, templos y el Salón Puente-Torre, muy fotografiado.",
        ja: "断崖、寺、橋楼殿が並ぶ壮大な峡谷。写真家に人気のスポットです。",
        ko: "절벽, 사원, 교루전이 있는 장관의 협곡. 사진가에게 인기 있는 장소입니다.",
        fr: "Une gorge spectaculaire de falaises, temples et du pavillon-pont, prisé des photographes.",
        de: "Eine dramatische Schlucht mit Klippen, Tempeln und der Brücken-Pagode, ein beliebtes Fotomotiv.",
        ru: "Живописное ущелье со скалами, храмами и мостовым залом, популярное у фотографов.",
        ar: "وادٍ درامي بجروف ومعابد وقاعة الجسر، وجهة مفضلة للمصورين."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhaozhou-bridge", hours: 1.5, transport: "taxi" },
      { id: "zhengding-ancient-city", hours: 2, transport: "taxi" },
      { id: "hebei-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [{ id: "xibaipo", hours: 2, transport: "taxi" }] },
    { stops: [{ id: "cangyan-mountain", hours: 3, transport: "taxi" }] }
  ];
})();
