/* Hohhot expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hohhot";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "shirite-zhao", zh: "席力图召", kind: "temple", palette: "clay", hours: 1, ticket: "¥30", photos: [], photosPending: true,
      name: { en: "Shirite Zhao Temple", es: "Templo Shirite Zhao", ja: "席力図召", ko: "시리투자오", fr: "Temple Shirite Zhao", de: "Shirite-Zhao-Tempel", ru: "Храм Ширитэ-Чжао", ar: "معبد شيريتي تشاو" },
      blurb: {
        en: "A Tibetan Buddhist monastery in the old city, with gilded roofs, murals and a quiet assembly hall.",
        es: "Un monasterio budista tibetano en el casco antiguo, con tejados dorados, murales y una sala de asamblea tranquila.",
        ja: "旧市街のチベット仏教寺院。金の屋根、壁画、静かな集会堂があります。",
        ko: "옛 도시의 티베트 불교 사원. 금빛 지붕, 벽화, 조용한 집회당이 있습니다.",
        fr: "Un monastère bouddhiste tibétain dans la vieille ville, avec toits dorés, peintures murales et salle d'assemblée calme.",
        de: "Ein tibetisch-buddhistisches Kloster in der Altstadt mit vergoldeten Dächern, Wandmalereien und ruhiger Versammlungshalle.",
        ru: "Тибетский буддийский монастырь в старом городе с золочёными крышами, росписями и тихим залом собраний.",
        ar: "دير بوذي تبّتي في المدينة القديمة بأسطح مذهبة ولوحات جدارية وقاعة اجتماع هادئة."
      }
    },
    {
      id: "general-office", zh: "将军衙署", kind: "palace", palette: "clay", hours: 1.5, ticket: "¥25", photos: [], photosPending: true,
      name: { en: "General's Yamen", es: "Yamen del General", ja: "将軍衙署", ko: "장군 아문", fr: "Yamen du général", de: "Yamen des Generals", ru: "Ямынь генерала", ar: "يامن الجنرال" },
      blurb: {
        en: "A Qing-era military administration compound in Hohhot, with courts, offices and exhibits on frontier rule.",
        es: "Un conjunto administrativo militar de la era Qing en Hohhot, con patios, oficinas y exposiciones sobre el gobierno fronterizo.",
        ja: "フフホトの清代軍事行政施設。中庭、執務室、辺境統治の展示があります。",
        ko: "후허하오터의 청나라 군사 행정 시설. 안뜰, 사무실, 변경 통치 전시가 있습니다.",
        fr: "Un ensemble administratif militaire Qing à Hohhot, avec cours, bureaux et expositions sur le gouvernement frontalier.",
        de: "Eine militärische Verwaltungsanlage der Qing-Zeit in Hohhot mit Höfen, Büros und Ausstellungen zur Grenzverwaltung.",
        ru: "Военно-административный комплекс эпохи Цин в Хух-Хото с дворами, кабинетами и экспозицией о пограничном управлении.",
        ar: "مجمع إداري عسكري من عهد تشينغ في هوهوت بأفنية ومكاتب ومعارض عن الحكم الحدودي."
      }
    },
    {
      id: "hasuhai", zh: "哈素海", kind: "water", palette: "jade", hours: 2.5, ticket: "¥50", photos: [], photosPending: true,
      name: { en: "Hasuhai Lake", es: "Lago Hasuhai", ja: "哈素海", ko: "하쑤하이", fr: "Lac Hasuhai", de: "Hasuhai-See", ru: "Озеро Хусухай", ar: "بحيرة هاسوهاي" },
      blurb: {
        en: "A reed-fringed lake west of Hohhot with birdlife, boat rides, fish restaurants and grassland views.",
        es: "Un lago rodeado de juncos al oeste de Hohhot con aves, paseos en barco, restaurantes de pescado y vistas a la estepa.",
        ja: "フフホト西の葦に囲まれた湖。野鳥、ボート、魚料理店、草原の眺めがあります。",
        ko: "후허하오터 서쪽 갈대 호수. 물새, 보트, 생선 식당, 초원 전망이 있습니다.",
        fr: "Un lac bordé de roseaux à l'ouest de Hohhot avec oiseaux, bateaux, restaurants de poisson et vues sur la steppe.",
        de: "Ein schilfgesäumter See westlich von Hohhot mit Vögeln, Booten, Fischrestaurants und Steppenblick.",
        ru: "Озеро в камышах к западу от Хух-Хото с птицами, лодками, рыбными ресторанами и видом на степь.",
        ar: "بحيرة تحيط بها القصب غرب هوهوت بطيور وقوارب ومطاعم سمك وإطلالات على السهوب."
      }
    },
    {
      id: "xilamuren", zh: "希拉穆仁草原", kind: "mountain", palette: "jade", hours: 5, ticket: "¥80", photos: [], photosPending: true,
      name: { en: "Xilamuren Grassland", es: "Estepa de Xilamuren", ja: "希拉穆仁草原", ko: "시라무런 초원", fr: "Steppe de Xilamuren", de: "Xilamuren-Steppe", ru: "Степь Ширамурэн", ar: "سهوب شيلامورن" },
      blurb: {
        en: "A rolling grassland north of Hohhot with yurt camps, horse riding, sheep herds and starry nights.",
        es: "Una estepa ondulada al norte de Hohhot con campamentos de yurtas, equitación, rebaños y noches estrelladas.",
        ja: "フフホト北の丘陵草原。ゲルキャンプ、乗馬、羊の群れ、星空があります。",
        ko: "후허하오터 북쪽 초원. 게르 캠프, 승마, 양 떼, 별밤이 있습니다.",
        fr: "Une steppe vallonnée au nord de Hohhot avec camps de yourtes, équitation, troupeaux et nuits étoilées.",
        de: "Eine hügelige Steppe nördlich von Hohhot mit Jurtencamps, Reiten, Schafherden und Sternennächten.",
        ru: "Холмистая степь к северу от Хух-Хото с юрточными лагерями, верховой ездой, отарами и звёздными ночами.",
        ar: "سهوب متموجة شمال هوهوت بمخيمات خيام وركوب خيل وقطعان أغنام وليالٍ مليئة بالنجوم."
      }
    },
    {
      id: "five-pagoda-temple", zh: "五塔寺", kind: "temple", palette: "clay", hours: 1, ticket: "¥35", photos: [], photosPending: true,
      name: { en: "Five Pagoda Temple", es: "Templo de las Cinco Pagodas", ja: "五塔寺", ko: "오탑사", fr: "Temple des Cinq Pagodes", de: "Fünf-Pagoden-Tempel", ru: "Храм пяти пагод", ar: "معبد الباغودات الخمس" },
      blurb: {
        en: "A Qianlong-era temple with a square base topped by five small pagodas and Mongolian astronomical carvings.",
        es: "Un templo de la era Qianlong con base cuadrada coronada por cinco pequeñas pagodas y tallas astronómicas mongolas.",
        ja: "乾隆時代の寺。方形基壇の上に五つの小塔とモンゴル天文彫刻があります。",
        ko: "건륭 시대 사원. 사각 기단 위에 다섯 작은 탑과 몽골 천문 조각이 있습니다.",
        fr: "Un temple de l'époque Qianlong avec une base carrée surmontée de cinq petites pagodes et des sculptures astronomiques mongoles.",
        de: "Ein Tempel der Qianlong-Zeit mit quadratischem Sockel, fünf kleinen Pagoden und mongolischen Astronomie-Reliefs.",
        ru: "Храм эпохи Цяньлуна с квадратным основанием, пятью малыми пагодами и монгольскими астрономическими рельефами.",
        ar: "معبد من عهد تشيان لونغ بقاعدة مربعة تعلوها خمس باغودات صغيرة ونقوش فلكية منغولية."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "dazhao-temple", hours: 1.5, transport: "walk" },
      { id: "shirite-zhao", hours: 1, transport: "walk" },
      { id: "saishang-old-street", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "inner-mongolia-museum", hours: 2, transport: "taxi" },
      { id: "general-office", hours: 1.5, transport: "taxi" },
      { id: "five-pagoda-temple", hours: 1, transport: "taxi" }
    ] },
    { stops: [
      { id: "zhaojun-museum", hours: 2, transport: "taxi" },
      { id: "hasuhai", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "huitengxile-grassland", hours: 4, transport: "taxi" },
      { id: "xilamuren", hours: 5, transport: "taxi" }
    ] }
  ];
})();
