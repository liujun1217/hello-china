/* Hong Kong expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hong-kong";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "tsim-sha-tsui-promenade", zh: "尖沙咀海滨", kind: "skyline", palette: "night", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hk-tsimshatsui-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Tsim Sha Tsui Promenade", es: "Paseo de Tsim Sha Tsui", ja: "尖沙咀海浜", ko: "침사추이 해변", fr: "Promenade de Tsim Sha Tsui", de: "Tsim Sha Tsui Promenade", ru: "Набережная Чимсачёй", ar: "ممشى تسيم شا تسوي" },
      blurb: {
        en: "A waterfront walk facing the Hong Kong Island skyline, with the Avenue of Stars and the nightly light show.",
        es: "Un paseo frente al horizonte de la isla de Hong Kong, con la Avenida de las Estrellas y el espectáculo nocturno.",
        ja: "香港島のスカイラインを望む海辺の遊歩道。星光大道と夜のライトショーがあります。",
        ko: "홍콩섬 스카이라인을 마주한 해안 산책로. 스타의 거리와 야간 라이트쇼가 있습니다.",
        fr: "Une promenade en front de mer face à la skyline de Hong Kong, avec l'avenue des Stars et le spectacle nocturne.",
        de: "Eine Uferpromenade mit Blick auf die Skyline von Hongkong, mit Avenue of Stars und nächtlicher Lichtshow.",
        ru: "Набережная с видом на горизонт Гонконга, Аллеей звёзд и вечерним световым шоу.",
        ar: "ممشى على الواجهة البحرية بإطلالة على أفق هونغ كونغ، مع شارع النجوم وعرض الضوء الليلي."
      }
    },
    {
      id: "hong-kong-disneyland", zh: "香港迪士尼乐园", kind: "park", palette: "rose", hours: 8, ticket: "from HK$639", photosPending: true,
      photos: ["/uploads/real/bing-hk-disney-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Hong Kong Disneyland", es: "Disneyland de Hong Kong", ja: "香港ディズニーランド", ko: "홍콩 디즈니랜드", fr: "Parc Disneyland de Hong Kong", de: "Hong Kong Disneyland", ru: "Гонконгский Диснейленд", ar: "ديزني لاند هونغ كونغ" },
      blurb: {
        en: "A full-day theme park on Lantau with castle shows, rides and fireworks, easy to reach by MTR.",
        es: "Un parque temático para un día completo en Lantau, con espectáculos de castillo, atracciones y fuegos artificiales.",
        ja: "ランタオ島の1日楽しめるテーマパーク。城のショー、アトラクション、花火があります。",
        ko: "란타우섬의 하루 코스 테마파크. 성 쇼, 놀이기구, 불꽃놀이가 있습니다.",
        fr: "Un parc à thème pour une journée sur Lantau, avec spectacles de château, attractions et feux d'artifice.",
        de: "Ein ganztägiger Freizeitpark auf Lantau mit Schloss-Shows, Fahrgeschäften und Feuerwerk.",
        ru: "Тематический парк на Лантау на целый день с шоу у замка, аттракционами и фейерверком.",
        ar: "حديقة موضوعات ليوم كامل في لانتاو مع عروض القلعة والألعاب والألعاب النارية."
      }
    },
    {
      id: "temple-street-night-market", zh: "庙街夜市", kind: "lane", palette: "festival", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hk-temple-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Temple Street Night Market", es: "Mercado Nocturno de Temple Street", ja: "廟街夜市", ko: "템플 스트리트 야시장", fr: "Marché de nuit de Temple Street", de: "Temple Street Nachtmarkt", ru: "Ночной рынок Темпл-стрит", ar: "سوق تمبل ستريت الليلي" },
      blurb: {
        en: "A lively Kowloon night market of street food, bargains, fortune tellers and Cantonese opera singers.",
        es: "Un animado mercado nocturno de Kowloon con comida callejera, gangas, adivinos y cantantes de ópera cantonesa.",
        ja: "九龍の活気ある夜市。屋台グルメ、掘り出し物、占い師、広東オペラの歌手が並びます。",
        ko: "주룽의 활기찬 야시장. 길거리 음식, bargain, 점술가, 광둥 오페라 가수들이 있습니다.",
        fr: "Un marché nocturne animé de Kowloon avec street food, bonnes affaires, diseurs de bonne aventure et chanteurs d'opéra cantonais.",
        de: "Ein lebhafter Nachtmarkt in Kowloon mit Streetfood, Schnäppchen, Wahrsagern und kantonesischen Opernsängern.",
        ru: "Оживлённый ночной рынок Коулуна с уличной едой, товарами, гадателями и кантонскими оперными певцами.",
        ar: "سوق ليلي نابض في كولون يضم طعام الشارع وصفقات وعرافين ومغني أوبرا كانتونية."
      }
    },
    {
      id: "tai-o-fishing-village", zh: "大澳渔村", kind: "water", palette: "jade", hours: 2.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hk-taio-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Tai O Fishing Village", es: "Pueblo Pesquero de Tai O", ja: "大澳漁村", ko: "타이오 어촌", fr: "Village de pêcheurs de Tai O", de: "Fischerdorf Tai O", ru: "Рыбацкая деревня Тайо", ar: "قرية تاي أو للصيادين" },
      blurb: {
        en: "A stilt-house fishing village on Lantau, with dried seafood stalls, small temples and boat rides.",
        es: "Un pueblo de pescadores con casas sobre pilotes en Lantau, con puestos de marisco seco, templos y paseos en barco.",
        ja: "ランタオ島の高床式漁村。干物の屋台、小さな寺、船遊びがあります。",
        ko: "란타우섬의 수상 가옥 어촌. 건어물 노점, 작은 사원, 뱃놀이가 있습니다.",
        fr: "Un village de pêcheurs sur pilotis à Lantau, avec étals de poisson séché, petits temples et balades en bateau.",
        de: "Ein Pfahlbau-Fischerdorf auf Lantau mit Trockenfischständen, kleinen Tempeln und Bootsfahrten.",
        ru: "Рыбацкая деревня на сваях на Лантау с прилавками сушёной рыбы, храмами и лодочными прогулками.",
        ar: "قرية صيادين على ركائز في لانتاو، بها أكشاك مأكولات بحرية مجففة ومعابد صغيرة ورحلات قوارب."
      }
    },
    {
      id: "hong-kong-palace-museum", zh: "香港故宫文化博物馆", kind: "palace", palette: "gold", hours: 2.5, ticket: "HK$60", photosPending: true,
      photos: ["/uploads/real/bing-hk-palacemuseum-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Hong Kong Palace Museum", es: "Museo del Palacio de Hong Kong", ja: "香港故宮文化博物館", ko: "홍콩 고궁 박물관", fr: "Musée du Palais de Hong Kong", de: "Hongkong-Palastmuseum", ru: "Гонконгский музей дворца", ar: "متحف قصر هونغ كونغ" },
      blurb: {
        en: "A waterfront museum of Chinese imperial art and treasures from the Palace Museum, in West Kowloon.",
        es: "Un museo junto al agua con arte y tesoros imperiales chinos del Museo del Palacio, en West Kowloon.",
        ja: "西九龍の水辺にある博物館。故宮博物院の中国宮廷美術と宝物を展示します。",
        ko: "서구룡 해안의 박물관. 고궁박물원의 중국 황실 예술과 보물을 전시합니다.",
        fr: "Un musée en bord d'eau consacré à l'art impérial chinois et aux trésors du Musée du Palais, à West Kowloon.",
        de: "Ein Museum am Wasser mit chinesischer Kaiser kunst und Schätzen aus dem Palastmuseum in West Kowloon.",
        ru: "Музей на набережной Вест-Коулуна с китайским императорским искусством и сокровищами Музея дворца.",
        ar: "متحف على الواجهة البحرية في غرب كولون للفن الإمبراطوري الصيني وكنوز متحف القصر."
      }
    },
    {
      id: "ocean-park", zh: "香港海洋公园", kind: "park", palette: "jade", hours: 6, ticket: "from HK$498", photosPending: true,
      photos: ["/uploads/real/bing-hk-oceanpark-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Ocean Park", es: "Ocean Park", ja: "香港海洋公園", ko: "오션 파크", fr: "Ocean Park", de: "Ocean Park", ru: "Оушен-парк", ar: "أوشن بارك" },
      blurb: {
        en: "A big marine and theme park on the south side of Hong Kong Island, with cable cars, aquariums and rides.",
        es: "Un gran parque marino y temático en el sur de la isla de Hong Kong, con teleférico, acuarios y atracciones.",
        ja: "香港島南部の大型マリン＆テーマパーク。ロープウェイ、水族館、アトラクションがあります。",
        ko: "홍콩섬 남부의 대형 해양·테마파크. 케이블카, 수족관, 놀이기구가 있습니다.",
        fr: "Un grand parc marin et de loisirs au sud de l'île de Hong Kong, avec téléphérique, aquariums et attractions.",
        de: "Ein großer Meeres- und Freizeitpark im Süden Hongkongs mit Seilbahn, Aquarien und Fahrgeschäften.",
        ru: "Большой морской и тематический парк на юге Гонконга с канатной дорогой, аквариумами и аттракционами.",
        ar: "حديقة بحرية وموضوعات كبيرة في جنوب جزيرة هونغ كونغ، مع تلفريك وأحواض مائية وألعاب."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "victoria-peak", hours: 2, transport: "taxi" },
      { id: "star-ferry", hours: 1, transport: "walk" },
      { id: "tsim-sha-tsui-promenade", hours: 1.5, transport: "walk" }
    ] },
    { stops: [
      { id: "hong-kong-palace-museum", hours: 2.5, transport: "metro" },
      { id: "temple-street-night-market", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "tian-tan-buddha", hours: 2, transport: "metro" },
      { id: "tai-o-fishing-village", hours: 2.5, transport: "taxi" }
    ] },
    { stops: [{ id: "hong-kong-disneyland", hours: 8, transport: "metro" }] }
  ];
})();
