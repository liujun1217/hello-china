/* Suqian expansion: two attractions and a three-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "suqian";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "luoma-lake", zh: "骆马湖", kind: "water", palette: "jade", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-sq-luoma-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Luoma Lake", es: "Lago Luoma", ja: "駱馬湖", ko: "뤄마호", fr: "Lac Luoma", de: "Luoma-See", ru: "Озеро Лома", ar: "بحيرة لوما" },
      blurb: {
        en: "A large freshwater lake with beaches, wetlands, seafood restaurants and sunset views.",
        es: "Un gran lago de agua dulce con playas, humedales, restaurantes de marisco y atardeceres.",
        ja: "大きな淡水湖。ビーチ、湿地、海鮮レストラン、夕日があります。",
        ko: "큰 담수호. 해변, 습지, 해산물 식당, 노을이 있습니다.",
        fr: "Un grand lac d'eau douce avec plages, zones humides, restaurants de fruits de mer et couchers de soleil.",
        de: "Ein großer Süßwassersee mit Stränden, Feuchtgebieten, Meeresfrüchterestaurants und Sonnenuntergängen.",
        ru: "Большое пресноводное озеро с пляжами, водно-болотными угодьями, ресторанами и закатами.",
        ar: "بحيرة عذبة كبيرة بشواطئ ومستنقعات ومطاعم مأكولات بحرية وإطلالات غروب."
      }
    },
    {
      id: "longwangmiao-palace", zh: "龙王庙行宫", kind: "palace", palette: "gold", hours: 1.5, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-sq-palace-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Longwangmiao Palace", es: "Palacio Longwangmiao", ja: "龍王廟行宮", ko: "룽왕먀오 행궁", fr: "Palais Longwangmiao", de: "Longwangmiao-Palast", ru: "Дворец Лунванмяо", ar: "قصر لونغوانغمياو" },
      blurb: {
        en: "A Qing imperial lodge and temple complex with red walls, courtyards and dragon-carved details.",
        es: "Un alojamiento imperial Qing y complejo de templos con muros rojos, patios y detalles de dragones.",
        ja: "清代の皇帝行宮と寺院群。赤い壁、庭園、龍の彫刻があります。",
        ko: "청나라 황실 행궁과 사원군. 붉은 벽, 안뜰, 용 조각이 있습니다.",
        fr: "Un pavillon impérial Qing et un complexe de temples avec murs rouges, cours et motifs de dragons.",
        de: "Ein kaiserliches Qing-Quartier und Tempelkomplex mit roten Mauern, Höfen und Drachenmotiven.",
        ru: "Императорский павильон и храмовый комплекс Цин с красными стенами, дворами и драконами.",
        ar: "استراحة إمبراطورية من عهد تشينغ ومجمع معابد بجدران حمراء وأفنية ونقوش تنين."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "hongze-lake-wetland", hours: 2.5, transport: "taxi" },
      { id: "santai-mountain", hours: 3, transport: "taxi" },
      { id: "xiangwang-hometown", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "luoma-lake", hours: 2.5, transport: "taxi" },
      { id: "longwangmiao-palace", hours: 1.5, transport: "taxi" }
    ] }
  ];
})();
