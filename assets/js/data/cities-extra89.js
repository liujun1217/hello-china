/* Lijiang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "lijiang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "mufu-mansion", zh: "木府", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥40", photos: [], photosPending: true,
      name: { en: "Mufu Mansion", es: "Mansión Mufu", ja: "木府", ko: "무푸", fr: "Manoir Mufu", de: "Mufu-Anwesen", ru: "Усадьба Муфу", ar: "قصر موفو" },
      blurb: {
        en: "The restored residence of the Naxi Mu chieftains, with courtyards, halls and views over the old town roofs.",
        es: "La residencia restaurada de los caciques naxi Mu, con patios, salas y vistas a los tejados del casco antiguo.",
        ja: "ナシ族木氏土司の復元邸宅。中庭、殿堂、旧市街の屋根の眺めがあります。",
        ko: "나시족 무씨 토사의 복원 저택. 안뜰, 전각, 옛 거리 지붕 전망이 있습니다.",
        fr: "La résidence restaurée des chefs naxi Mu, avec cours, salles et vues sur les toits de la vieille ville.",
        de: "Die restaurierte Residenz der Naxi-Häuptlinge Mu mit Höfen, Hallen und Blick auf die Dächer der Altstadt.",
        ru: "Восстановленная резиденция насийских вождей Му с дворами, залами и видом на крыши старого города.",
        ar: "مقر زعماء ناشي مو المررم بأفنية وقاعات وإطلالات على أسطح البلدة القديمة."
      }
    },
    {
      id: "baisha-old-town", zh: "白沙古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Baisha Old Town", es: "Ciudad Antigua de Baisha", ja: "白沙古鎮", ko: "바이사 고진", fr: "Vieille ville de Baisha", de: "Altstadt Baisha", ru: "Древний город Байша", ar: "بلدة بايشا القديمة" },
      blurb: {
        en: "A quieter Naxi village north of Lijiang with murals, old courtyards and views of Jade Dragon Snow Mountain.",
        es: "Una aldea naxi más tranquila al norte de Lijiang con murales, patios antiguos y vistas a la Montaña de Nieve del Dragón de Jade.",
        ja: "麗江北の静かなナシ族の村。壁画、古い中庭、玉龍雪山の眺めがあります。",
        ko: "리장 북쪽의 조용한 나시족 마을. 벽화, 옛 안뜰, 위룽설산 전망이 있습니다.",
        fr: "Un village naxi plus calme au nord de Lijiang avec peintures murales, vieilles cours et vues sur la montagne du Dragon de Jade.",
        de: "Ein ruhigeres Naxi-Dorf nördlich von Lijiang mit Wandmalereien, alten Höfen und Blick auf den Jade-Drachen-Schneeberg.",
        ru: "Более тихая насийская деревня к северу от Лицзяна с росписями, старыми дворами и видом на снежную гору Юйлун.",
        ar: "قرية ناشي أهدأ شمال ليجيانغ بلوحات جدارية وأفنية قديمة وإطلالات على جبل التنين اليشمي الثلجي."
      }
    },
    {
      id: "blue-moon-valley", zh: "蓝月谷", kind: "water", palette: "jade", hours: 2, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Blue Moon Valley", es: "Valle de la Luna Azul", ja: "藍月谷", ko: "푸른 달 계곡", fr: "Vallée de la Lune bleue", de: "Tal des blauen Mondes", ru: "Долина Голубой луны", ar: "وادي القمر الأزرق" },
      blurb: {
        en: "A series of turquoise terraced pools below Jade Dragon Snow Mountain, with boardwalks and waterfall views.",
        es: "Una serie de pozas escalonadas turquesas bajo la Montaña de Nieve del Dragón de Jade, con pasarelas y cascadas.",
        ja: "玉龍雪山の麓に連なるターコイズ色の段々池。木道と滝の眺めがあります。",
        ko: "위룽설산 아래 이어지는 청록색 계단 못. 나무 산책로와 폭포 전망이 있습니다.",
        fr: "Une série de bassins en terrasses turquoise sous la montagne du Dragon de Jade, avec passerelles et cascades.",
        de: "Eine Reihe türkisfarbener Terrassenbecken unter dem Jade-Drachen-Schneeberg mit Stegen und Wasserfällen.",
        ru: "Каскад бирюзовых террасных водоёмов у подножия снежной горы Юйлун с настилами и водопадами.",
        ar: "سلسلة برك فيروزية مدرجة أسفل جبل التنين اليشمي الثلجي بممرات خشبية وشلالات."
      }
    },
    {
      id: "tiger-leaping-gorge", zh: "虎跳峡", kind: "canyon", palette: "stone", hours: 3, ticket: "¥45", photos: [], photosPending: true,
      name: { en: "Tiger Leaping Gorge", es: "Garganta del Salto del Tigre", ja: "虎跳峡", ko: "호도협", fr: "Gorges du Saut du Tigre", de: "Tiger-Sprung-Schlucht", ru: "Ущелье Прыгающего тигра", ar: "وادي قفزة النمر" },
      blurb: {
        en: "One of the world's deepest river gorges, where the Jinsha River roars between Jade Dragon and Haba snow mountains.",
        es: "Una de las gargantas fluviales más profundas del mundo, donde el río Jinsha ruge entre las montañas Jade Dragon y Haba.",
        ja: "世界有数の深い峡谷。玉龍雪山と哈巴雪山の間を金沙江が轟音とともに流れます。",
        ko: "세계에서 가장 깊은 강 협곡 중 하나. 위룽설산과 하바설산 사이로 진사강이 굉음치며 흐릅니다.",
        fr: "L'une des gorges fluviales les plus profondes du monde, où le Jinsha rugit entre les monts Jade Dragon et Haba.",
        de: "Eine der tiefsten Flussschluchten der Welt, in der der Jinsha zwischen Jade-Drachen- und Haba-Schneeberg tost.",
        ru: "Одно из самых глубоких речных ущелий мира, где Цзиньша ревёт между снежными горами Юйлун и Хаба.",
        ar: "من أعمق وديان الأنهار في العالم حيث يهدر نهر جينشا بين جبلي التنين اليشمي وهابا الثلجيين."
      }
    },
    {
      id: "lugu-lake", zh: "泸沽湖", kind: "water", palette: "jade", hours: 5, ticket: "¥70", photos: [], photosPending: true,
      name: { en: "Lugu Lake", es: "Lago Lugu", ja: "泸沽湖", ko: "루구호", fr: "Lac Lugu", de: "Lugu-See", ru: "Озеро Лугу", ar: "بحيرة لوغو" },
      blurb: {
        en: "A high mountain lake shared with Sichuan, home of the Mosuo people, with wooden boats and island temples.",
        es: "Un lago de alta montaña compartido con Sichuan, hogar del pueblo mosuo, con barcas de madera y templos en islas.",
        ja: "四川省と共有する高山湖。モソ族の故郷で、木造船と島の寺があります。",
        ko: "쓰촨과 공유하는 고산 호수. 모쒀족의 고향으로 목선과 섬 사원이 있습니다.",
        fr: "Un lac de haute montagne partagé avec le Sichuan, patrie des Mosuo, avec barques en bois et temples insulaires.",
        de: "Ein Hochgebirgssee, geteilt mit Sichuan, Heimat der Mosuo, mit Holzbooten und Inseltempeln.",
        ru: "Высокогорное озеро на границе с Сычуанем, родина мосо, с деревянными лодками и храмами на островах.",
        ar: "بحيرة جبلية عالية مشتركة مع سيتشوان، موطن شعب موسو، بقوارب خشبية ومعابد جزرية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "lijiang-old-town", hours: 2, transport: "walk" },
      { id: "mufu-mansion", hours: 1.5, transport: "walk" },
      { id: "black-dragon-pool", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "jade-dragon-mountain", hours: 4, transport: "taxi" },
      { id: "blue-moon-valley", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "shuhe-ancient-town", hours: 2, transport: "taxi" },
      { id: "baisha-old-town", hours: 2, transport: "taxi" },
      { id: "lashi-lake", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "tiger-leaping-gorge", hours: 3, transport: "taxi" },
      { id: "lugu-lake", hours: 5, transport: "taxi" }
    ] }
  ];
})();
