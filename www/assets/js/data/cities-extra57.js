/* Zhangye expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "zhangye";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "mati-temple", zh: "马蹄寺", kind: "temple", palette: "clay", hours: 3, ticket: "¥74", photosPending: true,
      photos: ["/uploads/real/bing-zy-mati-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Mati Temple", es: "Templo Mati", ja: "馬蹄寺", ko: "마티사", fr: "Temple Mati", de: "Mati-Tempel", ru: "Храм Мати", ar: "معبد ماتي" },
      blurb: {
        en: "A cliffside Buddhist complex of cave temples and shrines carved into the Qilian foothills.",
        es: "Un complejo budista en un acantilado con templos rupestres y santuarios excavados en las estribaciones de Qilian.",
        ja: "祁連山麓の崖に刻まれた石窟寺院と祠の仏教複合施設。",
        ko: "치롄산 기슭 절벽에 새겨진 석굴 사원과 사당의 불교 유적.",
        fr: "Un complexe bouddhiste à flanc de falaise avec temples rupestres et sanctuaires dans les contreforts du Qilian.",
        de: "Eine buddhistische Anlage in der Felswand mit Höhlentempeln und Schreinen im Qilian-Vorgebirge.",
        ru: "Буддийский комплекс в скале с пещерными храмами и святилищами в предгорьях Циляня.",
        ar: "مجمع بوذي على الجرف بمعابد كهفية ومقامات منقورة في سفوح تشيليان."
      }
    },
    {
      id: "zhangye-wetland", zh: "张掖国家湿地公园", kind: "water", palette: "jade", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-zy-wetland-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Zhangye National Wetland Park", es: "Parque Nacional de Humedales de Zhangye", ja: "張掖国家湿地公園", ko: "장예 국가습지공원", fr: "Parc national des zones humides de Zhangye", de: "Nationaler Feuchtgebietspark Zhangye", ru: "Национальный парк водно-болотных угодий Чжанъе", ar: "حديقة تشانغيه الوطنية للأراضي الرطبة" },
      blurb: {
        en: "A green wetland of reed beds, lakes and boardwalks on the edge of the Hexi Corridor oasis.",
        es: "Un humedal verde de cañaverales, lagos y pasarelas en el borde del oasis del Corredor de Hexi.",
        ja: "河西回廊のオアシス縁にある、葦原、湖、木道の緑の湿地。",
        ko: "허시 회랑 오아시스 가장자리의 갈대밭, 호수, 나무길이 있는 푸른 습지.",
        fr: "Une zone humide verte de roseaux, lacs et passerelles en bordure de l'oasis du corridor de Hexi.",
        de: "Ein grünes Feuchtgebiet aus Schilf, Seen und Stegen am Rand der Oase des Hexi-Korridors.",
        ru: "Зелёное водно-болотное угодье с тростником, озёрами и настилами на краю оазиса Хэси.",
        ar: "أرض رطبة خضراء من القصب والبحيرات والممرات الخشبية على حافة واحة ممر هشي."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "zhangye-danxia", hours: 3, transport: "taxi" },
      { id: "giant-buddha-temple", hours: 1.5, transport: "taxi" },
      { id: "zhangye-wetland", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "mati-temple", hours: 3, transport: "taxi" },
      { id: "shandan-horse-ranch", hours: 3, transport: "taxi" }
    ] }
  ];
})();
