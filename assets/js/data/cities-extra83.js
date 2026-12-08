/* Guiyang expansion: five text-first attractions with pending photos. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "guiyang";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "huaxi-park", zh: "花溪公园", kind: "garden", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Huaxi Park", es: "Parque Huaxi", ja: "花渓公園", ko: "화시 공원", fr: "Parc Huaxi", de: "Huaxi-Park", ru: "Парк Хуаси", ar: "حديقة هواشي" },
      blurb: {
        en: "A riverside park south of Guiyang with clear streams, bamboo, stone bridges and weekend picnic lawns.",
        es: "Un parque junto al río al sur de Guiyang con arroyos claros, bambú, puentes de piedra y céspedes para picnic.",
        ja: "貴陽南の河畔公園。清流、竹、石橋、週末のピクニック芝生があります。",
        ko: "구이양 남쪽 강변 공원. 맑은 물, 대나무, 돌다리, 주말 피크닉 잔디가 있습니다.",
        fr: "Un parc fluvial au sud de Guiyang avec ruisseaux clairs, bambous, ponts de pierre et pelouses de pique-nique.",
        de: "Ein Flusspark südlich von Guiyang mit klaren Bächen, Bambus, Steinbrücken und Picknickwiesen.",
        ru: "Прибрежный парк к югу от Гуйяна с чистыми ручьями, бамбуком, каменными мостами и газонами для пикника.",
        ar: "حديقة نهرية جنوب قوييانغ بجداول صافية وخيزران وجسور حجرية ومسطحات للنزهات."
      }
    },
    {
      id: "duocai-guizhou-city", zh: "多彩贵州城", kind: "lane", palette: "dusk", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Colorful Guizhou City", es: "Ciudad Colorida de Guizhou", ja: "多彩貴州城", ko: "다채로운 구이저우성", fr: "Ville colorée du Guizhou", de: "Buntes Guizhou-Stadt", ru: "Красочный город Гуйчжоу", ar: "مدينة قويتشو الملونة" },
      blurb: {
        en: "A cultural and shopping complex showcasing Guizhou's ethnic crafts, food, performances and architecture.",
        es: "Un complejo cultural y comercial que muestra artesanías étnicas, comida, espectáculos y arquitectura de Guizhou.",
        ja: "貴州の民族工芸、料理、公演、建築を紹介する文化商業施設。",
        ko: "구이저우의 민족 공예, 음식, 공연, 건축을 소개하는 문화·상업 복합시설.",
        fr: "Un complexe culturel et commercial présentant l'artisanat ethnique, la cuisine, les spectacles et l'architecture du Guizhou.",
        de: "Ein Kultur- und Einkaufskomplex mit ethnischem Kunsthandwerk, Essen, Aufführungen und Architektur Guizhous.",
        ru: "Культурно-торговый комплекс с этническими ремёслами, едой, представлениями и архитектурой Гуйчжоу.",
        ar: "مجمع ثقافي وتجاري يعرض حرف قويتشو العرقية وطعامها وعروضها وعمارتها."
      }
    },
    {
      id: "aha-lake", zh: "阿哈湖国家湿地公园", kind: "water", palette: "jade", hours: 2, ticket: "free", photos: [], photosPending: true,
      name: { en: "Aha Lake National Wetland Park", es: "Parque Nacional de Humedales del Lago Aha", ja: "阿哈湖国家湿地公園", ko: "아하호 국가습지공원", fr: "Parc national de zones humides du lac Aha", de: "Aha-See-Nationalfeuchtpark", ru: "Национальный парк водно-болотных угодий озера Аха", ar: "حديقة بحيرة آها الوطنية للأراضي الرطبة" },
      blurb: {
        en: "A reservoir wetland on the city edge with forest trails, birdlife, boardwalks and reservoir views.",
        es: "Un humedal de embalse en el borde de la ciudad con senderos forestales, aves, pasarelas y vistas al embalse.",
        ja: "市郊の貯水池湿地。森の道、野鳥、木道、貯水池の眺めがあります。",
        ko: "도시 외곽 저수지 습지. 숲길, 물새, 나무 산책로, 저수지 전망이 있습니다.",
        fr: "Une zone humide de réservoir en bord de ville avec sentiers forestiers, oiseaux, passerelles et vues sur le lac.",
        de: "Ein Stausee-Feuchtgebiet am Stadtrand mit Waldwegen, Vögeln, Stegen und Seeblick.",
        ru: "Водохранилище-угодье на краю города с лесными тропами, птицами, настилами и видом на водоём.",
        ar: "أراضٍ رطبة لخزان على أطراف المدينة بممرات غابات وطيور وممرات خشبية وإطلالات على الخزان."
      }
    },
    {
      id: "yangming-cave", zh: "修文阳明洞", kind: "canyon", palette: "stone", hours: 2, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Xiuwen Yangming Cave", es: "Cueva Yangming de Xiuwen", ja: "修文陽明洞", ko: "슈원 양명동", fr: "Grotte Yangming de Xiuwen", de: "Xiuwen-Yangming-Höhle", ru: "Пещера Янмина в Сювэне", ar: "كهف يانغمینغ في شييوين" },
      blurb: {
        en: "The cave where Ming philosopher Wang Yangming lived in exile, with a memorial hall and forested hills.",
        es: "La cueva donde el filósofo Ming Wang Yangming vivió desterrado, con sala conmemorativa y colinas boscosas.",
        ja: "明の哲学者・王陽明が配流生活を送った洞窟。記念館と森の丘があります。",
        ko: "명나라 철학자 왕양명이 유배 생활을 한 동굴. 기념관과 숲 언덕이 있습니다.",
        fr: "La grotte où le philosophe Ming Wang Yangming vécut en exil, avec salle commémorative et collines boisées.",
        de: "Die Höhle, in der der Ming-Philosoph Wang Yangming im Exil lebte, mit Gedenkhalle und bewaldeten Hügeln.",
        ru: "Пещера, где минский философ Ван Янмин жил в изгнании, с мемориальным залом и лесистыми холмами.",
        ar: "الكهف الذي عاش فيه الفيلسوف مينغ وانغ يانغمینغ في المنفى، بقاعة تذكارية وتلال مشجرة."
      }
    },
    {
      id: "xiangzhigou", zh: "香纸沟", kind: "canyon", palette: "jade", hours: 2.5, ticket: "¥60", photos: [], photosPending: true,
      name: { en: "Xiangzhigou", es: "Xiangzhigou", ja: "香紙溝", ko: "샹즈거우", fr: "Xiangzhigou", de: "Xiangzhigou", ru: "Сянчжигоу", ar: "شيانغتشيغو" },
      blurb: {
        en: "A forested valley of streams and waterfalls known for traditional paper-making and quiet hiking paths.",
        es: "Un valle boscoso de arroyos y cascadas conocido por la fabricación tradicional de papel y senderos tranquilos.",
        ja: "伝統的な紙すきで知られる渓谷。清流、滝、静かなハイキング道があります。",
        ko: "전통 종이 제작으로 유명한 계곡. 맑은 물, 폭포, 조용한 등산로가 있습니다.",
        fr: "Une vallée boisée de ruisseaux et cascades connue pour sa fabrication traditionnelle de papier et ses sentiers calmes.",
        de: "Ein bewaldetes Tal mit Bächen und Wasserfällen, bekannt für traditionelle Papierherstellung und ruhige Wanderwege.",
        ru: "Лесистая долина ручьёв и водопадов, известная традиционным производством бумаги и тихими тропами.",
        ar: "وادٍ حرجي بجداول وشلالات يشتهر بصناعة الورق التقليدية وممرات مشي هادئة."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "jiaxiu-tower", hours: 1, transport: "walk" },
      { id: "qianling-park", hours: 2, transport: "taxi" },
      { id: "guizhou-museum", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "qingyan-ancient-town", hours: 2.5, transport: "taxi" },
      { id: "huaxi-park", hours: 2, transport: "taxi" },
      { id: "tianhe-pool", hours: 3, transport: "taxi" }
    ] },
    { stops: [
      { id: "aha-lake", hours: 2, transport: "taxi" },
      { id: "duocai-guizhou-city", hours: 2, transport: "taxi" }
    ] },
    { stops: [
      { id: "yangming-cave", hours: 2, transport: "taxi" },
      { id: "xiangzhigou", hours: 2.5, transport: "taxi" }
    ] }
  ];
})();
