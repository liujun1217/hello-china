/* Ningbo expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "ningbo";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "xuedou-mountain", zh: "雪窦山", kind: "mountain", palette: "jade", hours: 3.5, ticket: "¥150", photos: [], photosPending: true,
      name: { en: "Xuedou Mountain", es: "Monte Xuedou", ja: "雪竇山", ko: "쉐도우산", fr: "Mont Xuedou", de: "Xuedou-Berg", ru: "Гора Сюэдоу", ar: "جبل شيودو" },
      blurb: {
        en: "A Buddhist mountain in Fenghua with the giant Maitreya statue, waterfall valleys and cable-car views.",
        es: "Una montaña budista en Fenghua con la estatua gigante de Maitreya, valles de cascadas y vistas en teleférico.",
        ja: "奉化の仏教の山。巨大弥勒像、滝の谷、ロープウェイの眺めがあります。",
        ko: "펑화의 불교 산. 거대 미륵상, 폭포 계곡, 케이블카 전망이 있습니다.",
        fr: "Une montagne bouddhiste à Fenghua avec l'immense statue de Maitreya, des vallées de cascades et des vues en téléphérique.",
        de: "Ein buddhistischer Berg in Fenghua mit riesiger Maitreya-Statue, Wasserfalltälern und Seilbahnblick.",
        ru: "Буддийская гора в Фэнхуа с гигантской статуей Майтрейи, водопадными долинами и видом с канатной дороги.",
        ar: "جبل بوذي في فينغهوا بتمثال مايتريا الضخم ووديان شلالات وإطلالات تلفريك."
      }
    },
    {
      id: "ningbo-museum", zh: "宁波博物馆", kind: "palace", palette: "stone", hours: 1.5, ticket: "free", photos: [], photosPending: true,
      name: { en: "Ningbo Museum", es: "Museo de Ningbo", ja: "寧波博物館", ko: "닝보 박물관", fr: "Musée de Ningbo", de: "Ningbo-Museum", ru: "Музей Нинбо", ar: "متحف نينغبو" },
      blurb: {
        en: "A striking museum built from recycled tiles and stones, covering Ningbo's port history and folk culture.",
        es: "Un museo llamativo construido con tejas y piedras recicladas, sobre la historia portuaria y la cultura popular de Ningbo.",
        ja: "古い瓦と石を再利用した印象的な博物館。寧波の港の歴史と民俗文化を扱います。",
        ko: "재활용 기와와 돌로 지은 인상적인 박물관. 닝보의 항구 역사와 민속 문화를 다룹니다.",
        fr: "Un musée frappant construit en tuiles et pierres recyclées, consacré à l'histoire portuaire et à la culture populaire de Ningbo.",
        de: "Ein markantes Museum aus recycelten Ziegeln und Steinen zu Ningbos Hafengeschichte und Volkskultur.",
        ru: "Эффектный музей из переработанной черепицы и камня, посвящённый портовой истории и народной культуре Нинбо.",
        ar: "متحف لافت مبني من قرميد وحجارة معاد تدويرها، يغطي تاريخ ميناء نينغبو والثقافة الشعبية."
      }
    },
    {
      id: "cicheng", zh: "慈城古镇", kind: "lane", palette: "clay", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Cicheng Ancient Town", es: "Ciudad Antigua de Cicheng", ja: "慈城古鎮", ko: "츠청 고진", fr: "Vieille ville de Cicheng", de: "Altstadt Cicheng", ru: "Древний город Цычэн", ar: "بلدة تسيتشنغ القديمة" },
      blurb: {
        en: "A well-preserved county town with Confucian temple, old yamen, brick lanes and traditional pastries.",
        es: "Una capital de condado bien conservada con templo confuciano, antiguo yamen, callejones de ladrillo y pasteles tradicionales.",
        ja: "保存状態の良い県城。孔子廟、旧県衙、れんがの路地、伝統菓子があります。",
        ko: "잘 보존된 현성. 공자묘, 옛 현아, 벽돌 골목, 전통 과자가 있습니다.",
        fr: "Une ville de comté bien conservée avec temple confucéen, ancien yamen, ruelles de brique et pâtisseries traditionnelles.",
        de: "Eine gut erhaltene Kreisstadt mit Konfuzius-Tempel, altem Yamen, Ziegelgassen und traditionellem Gebäck.",
        ru: "Хорошо сохранившийся уездный город с храмом Конфуция, старым ямынем, кирпичными переулками и традиционной выпечкой.",
        ar: "بلدة مقاطعة محفوظة جيداً بمعبد كونفوشيوس ويامن قديم وأزقة طوب وحلويات تقليدية."
      }
    },
    {
      id: "xiangshan-studio", zh: "象山影视城", kind: "palace", palette: "dusk", hours: 3, ticket: "¥150", photos: [], photosPending: true,
      name: { en: "Xiangshan Film Studio", es: "Estudio de Cine de Xiangshan", ja: "象山撮影所", ko: "샹산 영화세트장", fr: "Studio de cinéma de Xiangshan", de: "Xiangshan-Filmstudio", ru: "Киностудия Сяншань", ar: "استوديو شيانغشان السينمائي" },
      blurb: {
        en: "A large film and TV backlot with ancient streets, palace sets, stunt shows and costume experiences.",
        es: "Un gran plató de cine y televisión con calles antiguas, decorados de palacio, espectáculos y vestuario.",
        ja: "古い街並み、宮殿セット、スタントショー、衣装体験がある大型撮影所。",
        ko: "옛 거리, 궁전 세트, 스턴트 쇼, 의상 체험이 있는 대형 영화·TV 세트장.",
        fr: "Un grand décor de cinéma et télévision avec rues anciennes, palais, spectacles de cascades et costumes.",
        de: "Ein großes Film- und TV-Set mit alten Straßen, Palastkulissen, Stuntshows und Kostüm-Erlebnissen.",
        ru: "Большая кино- и телеплощадка со старыми улицами, дворцовыми декорациями, каскадёрскими шоу и костюмами.",
        ar: "موقع تصوير سينمائي وتلفزيوني كبير بشوارع قديمة وديكورات قصور وعروض ألعاب خطرة وتجارب أزياء."
      }
    },
    {
      id: "zhaobaoshan", zh: "招宝山", kind: "mountain", palette: "jade", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Zhaobaoshan", es: "Zhaobaoshan", ja: "招宝山", ko: "자오바오산", fr: "Zhaobaoshan", de: "Zhaobaoshan", ru: "Чжаобаошань", ar: "تشاوباوشان" },
      blurb: {
        en: "A coastal hill at the mouth of the Yong River with old forts, temples and views over the port.",
        es: "Una colina costera en la desembocadura del río Yong con fuertes antiguos, templos y vistas al puerto.",
        ja: "甬江河口の海辺の丘。古い砲台、寺、港の眺めがあります。",
        ko: "융강 하구의 해안 언덕. 옛 포대, 사원, 항구 전망이 있습니다.",
        fr: "Une colline côtière à l'embouchure du Yong avec vieux forts, temples et vues sur le port.",
        de: "Ein Küstenhügel an der Mündung des Yong mit alten Forts, Tempeln und Hafenblick.",
        ru: "Прибрежный холм в устье Юнцзяна со старыми фортами, храмами и видом на порт.",
        ar: "تل ساحلي عند مصب نهر يونغ بحصون قديمة ومعابد وإطلالات على الميناء."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "tianyi-pavilion", hours: 1.5, transport: "walk" },
      { id: "laowaitan", hours: 1.5, transport: "walk" },
      { id: "ningbo-museum", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "dongqian-lake", hours: 3, transport: "taxi" },
      { id: "zhaobaoshan", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "xikou", hours: 3, transport: "taxi" },
      { id: "xuedou-mountain", hours: 3.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "ayuwang-temple", hours: 1.5, transport: "taxi" },
      { id: "cicheng", hours: 2, transport: "taxi" },
      { id: "xiangshan-studio", hours: 3, transport: "taxi" }
    ] }
  ];
})();
