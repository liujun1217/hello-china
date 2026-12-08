/* Huangshan expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "huangshan";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "huizhou-ancient-city", zh: "徽州古城", kind: "lane", palette: "clay", hours: 2, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Huizhou Ancient City", es: "Ciudad Antigua de Huizhou", ja: "徽州古城", ko: "후이저우 고성", fr: "Vieille ville de Huizhou", de: "Altstadt Huizhou", ru: "Древний город Хуэйчжоу", ar: "مدينة هويتشو القديمة" },
      blurb: {
        en: "The old Shexian county town with a Song-style gate, Huizhou merchant houses, stone lanes and an八角牌坊.",
        es: "La antigua capital del condado de Shexian con puerta Song, casas de comerciantes Huizhou, callejones y un arco de ocho lados.",
        ja: "歙県の古い県城。宋風の城門、徽州商人の邸宅、石畳、八角牌坊があります。",
        ko: "서현의 옛 현성. 송나라 양식 성문, 후이저우 상인 저택, 돌길, 팔각 패방이 있습니다.",
        fr: "L'ancienne ville de Shexian avec porte Song, maisons de marchands Huizhou, ruelles et arche octogonale.",
        de: "Die alte Kreisstadt Shexian mit Song-Tor, Huizhou-Kaufmannshäusern, Steingassen und achteckigem Ehrenbogen.",
        ru: "Старый уездный город Шэсянь с воротами Сун, домами хуэйчжоуских торговцев, переулками и восьмиугольной аркой.",
        ar: "بلدة شيكسيان القديمة ببوابة سونغ وبيوت تجار هويتشو وأزقة حجرية وقوس ثماني."
      }
    },
    {
      id: "tangyue-arches", zh: "棠樾牌坊群", kind: "lane", palette: "stone", hours: 1.5, ticket: "¥100", photos: [], photosPending: true,
      name: { en: "Tangyue Memorial Archways", es: "Arcos Conmemorativos de Tangyue", ja: "棠樾牌坊群", ko: "탕웨 패방군", fr: "Arches commémoratives de Tangyue", de: "Tangyue-Gedenkbögen", ru: "Мемориальные арки Танъюэ", ar: "أقواس تانغيو التذكارية" },
      blurb: {
        en: "Seven Ming-Qing stone archways along a village path, honouring loyalty, filial piety and charity.",
        es: "Siete arcos de piedra Ming-Qing a lo largo de un camino aldeano, que honran lealtad, piedad filial y caridad.",
        ja: "村道に並ぶ明清の石牌坊七基。忠義、孝行、慈善を称えています。",
        ko: "마을 길을 따라 늘어선 명청 시대 석패방 7기. 충의, 효도, 자선을 기립니다.",
        fr: "Sept arches de pierre Ming-Qing le long d'un chemin de village, honorant loyauté, piété filiale et charité.",
        de: "Sieben Steinbögen aus Ming und Qing entlang eines Dorfwegs, die Loyalität, Kindespietät und Wohltätigkeit ehren.",
        ru: "Семь каменных арок эпох Мин и Цин вдоль деревенской тропы в честь верности, сыновней почтительности и милосердия.",
        ar: "سبعة أقواس حجرية من عهدي مينغ وتشينغ على ممر قرية تكريماً للوفاء والبر والإحسان."
      }
    },
    {
      id: "xinanjing-gallery", zh: "新安江山水画廊", kind: "water", palette: "jade", hours: 3, ticket: "¥120", photos: [], photosPending: true,
      name: { en: "Xin'an River Landscape Gallery", es: "Galería Paisajística del Río Xin'an", ja: "新安江山水画廊", ko: "신안강 산수화랑", fr: "Galerie paysagère de la rivière Xin'an", de: "Xin'an-Fluss-Landschaftsgalerie", ru: "Пейзажная галерея реки Синьань", ar: "معرض مناظر نهر شينآن" },
      blurb: {
        en: "A boat journey through misty Huizhou villages, tea hills and river bends, with seasonal blossom and rapeseed.",
        es: "Un viaje en barco por aldeas Huizhou brumosas, colinas de té y meandros, con flores y colza de temporada.",
        ja: "霧の徽州集落、茶山、川の曲がりを巡る船旅。季節の花と菜の花があります。",
        ko: "안개 낀 후이저우 마을, 찻잎 언덕, 강 굽이를 지나는 뱃길. 계절 꽃과 유채꽃이 있습니다.",
        fr: "Un trajet en bateau à travers villages Huizhou brumeux, collines de thé et méandres, avec fleurs et colza de saison.",
        de: "Eine Bootsfahrt durch neblige Huizhou-Dörfer, Teehügel und Flussschleifen mit Saisonblüten und Raps.",
        ru: "Лодочный маршрут через туманные хуэйчжоуские деревни, чайные холмы и излучины с сезонными цветами и рапсом.",
        ar: "رحلة بالقارب عبر قرى هويتشو الضبابية وتلال الشاي وانحناءات النهر بزهور موسمية ولفت."
      }
    },
    {
      id: "qiyun-mountain", zh: "齐云山", kind: "mountain", palette: "jade", hours: 3, ticket: "¥75", photos: [], photosPending: true,
      name: { en: "Qiyun Mountain", es: "Monte Qiyun", ja: "斉雲山", ko: "치윈산", fr: "Mont Qiyun", de: "Qiyun-Berg", ru: "Гора Циюнь", ar: "جبل تشيون" },
      blurb: {
        en: "A Taoist mountain in Xiuning with cliff temples, stone inscriptions, Danxia rock and cloud-sea views.",
        es: "Una montaña taoísta en Xiuning con templos en acantilados, inscripciones, roca Danxia y mares de nubes.",
        ja: "休寧の道教の山。崖寺、石刻、丹霞岩、雲海の眺めがあります。",
        ko: "슈닝의 도교 산. 절벽 사원, 석각, 단샤 바위, 운해 전망이 있습니다.",
        fr: "Une montagne taoïste à Xiuning avec temples de falaise, inscriptions, roche Danxia et mers de nuages.",
        de: "Ein taoistischer Berg in Xiuning mit Klippentempeln, Steininschriften, Danxia-Fels und Wolkenmeer.",
        ru: "Даосская гора в Сюнине с храмами в скалах, надписями, породой данься и морем облаков.",
        ar: "جبل طاوي في شيونينغ بمعابد جرفية ونقوش وصخور دانكسيا وبحار سحب."
      }
    },
    {
      id: "feicui-valley", zh: "翡翠谷", kind: "canyon", palette: "jade", hours: 2.5, ticket: "¥90", photos: [], photosPending: true,
      name: { en: "Feicui Valley", es: "Valle Feicui", ja: "翡翠谷", ko: "페이추이 계곡", fr: "Vallée Feicui", de: "Feicui-Tal", ru: "Долина Фэйцуй", ar: "وادي فايتسوي" },
      blurb: {
        en: "A stream valley below Huangshan with emerald pools, waterfalls, bamboo and stone-step trails.",
        es: "Un valle de arroyos bajo Huangshan con pozas esmeralda, cascadas, bambú y senderos de piedra.",
        ja: "黄山の麓の渓谷。エメラルドの淵、滝、竹、石段の道があります。",
        ko: "황산 아래 계곡. 에메랄드 못, 폭포, 대나무, 돌계단 길이 있습니다.",
        fr: "Une vallée de ruisseaux sous Huangshan avec bassins émeraude, cascades, bambous et sentiers en pierre.",
        de: "Ein Bachtal unterhalb des Huangshan mit smaragdgrünen Becken, Wasserfällen, Bambus und Steintreppen.",
        ru: "Долина ручьёв у подножия Хуаншаня с изумрудными ваннами, водопадами, бамбуком и каменными ступенями.",
        ar: "وادٍ نهري أسفل هوانغشان ببرك زمردية وشلالات وخيزران وممرات حجرية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "mount-huangshan", hours: 5, transport: "taxi" },
      { id: "tunxi-old-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "hongcun", hours: 2.5, transport: "taxi" },
      { id: "xidi", hours: 2.5, transport: "taxi" },
      { id: "chengkan", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "huizhou-ancient-city", hours: 2, transport: "taxi" },
      { id: "tangyue-arches", hours: 1.5, transport: "taxi" },
      { id: "xinanjing-gallery", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "qiyun-mountain", hours: 3, transport: "taxi" },
      { id: "feicui-valley", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
