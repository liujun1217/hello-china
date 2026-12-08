/* Lhasa expansion: two attractions and a two-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lhasa";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "sera-monastery", zh: "色拉寺", kind: "temple", palette: "gold", hours: 2, ticket: "¥50", photosPending: true,
      photos: ["/uploads/real/bing-ls-sera-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Sera Monastery", es: "Monasterio de Sera", ja: "セラ寺", ko: "세라사", fr: "Monastère de Sera", de: "Sera-Kloster", ru: "Монастырь Сера", ar: "دير سيرا" },
      blurb: {
        en: "One of Lhasa's great Gelug monasteries, known for its whitewashed halls and afternoon monk debates.",
        es: "Uno de los grandes monasterios Gelug de Lhasa, conocido por sus salas encaladas y los debates de monjes por la tarde.",
        ja: "ラサの大ゲルク派寺院。白壁の堂と午後の僧侶の論議で知られます。",
        ko: "라사의 큰 겔룩파 사원. 흰 벽 건물과 오후 승려 논쟁으로 유명합니다.",
        fr: "L'un des grands monastères Gelug de Lhassa, connu pour ses salles blanches et les débats de moines l'après-midi.",
        de: "Eines der großen Gelug-Klöster Lhasas, bekannt für seine weiß getünchten Hallen und die Nachmittagsdebatten der Mönche.",
        ru: "Один из великих монастырей гелуг Лхасы, известный белыми залами и послеобеденными диспутами монахов.",
        ar: "أحد أديرة غيلوغ الكبرى في لاسا، يشتهر بقاعاته البيضاء ومناظرات الرهبان بعد الظهر."
      }
    },
    {
      id: "norbulingka", zh: "罗布林卡", kind: "garden", palette: "jade", hours: 2, ticket: "¥60", photosPending: true,
      photos: ["/uploads/real/bing-ls-norbulingka-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Norbulingka", es: "Norbulingka", ja: "ノルブリンカ", ko: "노르부링카", fr: "Norbulingka", de: "Norbulingka", ru: "Норбулинка", ar: "نوربولينكا" },
      blurb: {
        en: "The former summer palace of the Dalai Lamas, with gardens, ponds and painted pavilions.",
        es: "El antiguo palacio de verano de los dalái lamas, con jardines, estanques y pabellones pintados.",
        ja: "ダライ・ラマの旧夏宮。庭園、池、彩色された東屋があります。",
        ko: "달라이 라마의 옛 여름 궁전. 정원, 연못, 채색 정자가 있습니다.",
        fr: "L'ancien palais d'été des dalaï-lamas, avec jardins, étangs et pavillons peints.",
        de: "Der frühere Sommerpalast der Dalai Lamas mit Gärten, Teichen und bemalten Pavillons.",
        ru: "Бывшая летняя резиденция далай-лам с садами, прудами и расписными павильонами.",
        ar: "القصر الصيفي السابق للدالاي لاما، بحدائق وبرك وأجنحة مزخرفة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "potala-palace", hours: 2.5, transport: "walk" },
      { id: "jokhang-temple", hours: 1.5, transport: "walk" },
      { id: "barkhor-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "sera-monastery", hours: 2, transport: "taxi" },
      { id: "norbulingka", hours: 2, transport: "taxi" }
    ] }
  ];
})();
