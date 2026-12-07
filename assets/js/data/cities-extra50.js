/* Yinchuan expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "yinchuan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "sand-lake", zh: "沙湖", kind: "water", palette: "jade", hours: 3, ticket: "¥120", photosPending: true,
      photos: ["/uploads/real/bing-yc2-sandlake-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Sand Lake", es: "Lago de Arena", ja: "沙湖", ko: "사호", fr: "Lac de sable", de: "Sandsee", ru: "Песчаное озеро", ar: "بحيرة الرمل" },
      blurb: {
        en: "A desert wetland where reed beds, dunes and open water meet, with boat rides and birdwatching.",
        es: "Un humedal desértico donde se encuentran cañaverales, dunas y agua abierta, con paseos en barco y observación de aves.",
        ja: "葦原、砂丘、水面が交わる砂漠の湿地。遊覧船と野鳥観察が楽しめます。",
        ko: "갈대밭, 모래언덕, 넓은 물이 만나는 사막 습지. 유람선과 조류 관찰을 즐길 수 있습니다.",
        fr: "Une zone humide désertique où roseaux, dunes et eau libre se rencontrent, avec promenades en bateau et observation des oiseaux.",
        de: "Ein Wüstenfeuchtgebiet, in dem Schilf, Dünen und offenes Wasser zusammentreffen, mit Bootstouren und Vogelbeobachtung.",
        ru: "Пустынное водно-болотное угодье, где встречаются тростник, дюны и открытая вода; катание на лодке и наблюдение за птицами.",
        ar: "أرض رطبة صحراوية تلتقي فيها القصب والكثبان والمياه المفتوحة، برحلات قوارب ومراقبة طيور."
      }
    },
    {
      id: "shuidonggou", zh: "水洞沟", kind: "canyon", palette: "clay", hours: 3, ticket: "¥76", photosPending: true,
      photos: ["/uploads/real/bing-yc2-shuidonggou-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Shuidonggou", es: "Shuidonggou", ja: "水洞溝", ko: "수이둥거우", fr: "Shuidonggou", de: "Shuidonggou", ru: "Шуйдунгогу", ar: "شويدونغغو" },
      blurb: {
        en: "A Palaeolithic site and canyon of loess cliffs, caves and the remains of a Ming-era Great Wall fort.",
        es: "Un yacimiento paleolítico y cañón de acantilados de loes, cuevas y restos de un fuerte de la Gran Muralla Ming.",
        ja: "旧石器時代遺跡と黄土の峡谷。洞窟と明代長城の砦跡があります。",
        ko: "구석기 유적과 황토 절벽 협곡. 동굴과 명나라 만리장성 요새 유적이 있습니다.",
        fr: "Un site paléolithique et un canyon de falaises de loess, grottes et vestiges d'un fort Ming de la Grande Muraille.",
        de: "Eine altsteinzeitliche Fundstätte und Lössschluchten mit Höhlen und Resten eines Ming-Forts der Großen Mauer.",
        ru: "Палеолитическая стоянка и каньон лёссовых обрывов с пещерами и остатками минского форта Великой стены.",
        ar: "موقع من العصر الحجري القديم ووادٍ من جروف اللوس وكهوف وأطلال حصن من سور الصين العظيم من عهد مينغ."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "western-xia-tombs", hours: 2.5, transport: "taxi" },
      { id: "zhenbeibao", hours: 2, transport: "taxi" },
      { id: "helan-rock-art", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "sand-lake", hours: 3, transport: "taxi" },
      { id: "shuidonggou", hours: 3, transport: "taxi" }
    ] }
  ];
})();
