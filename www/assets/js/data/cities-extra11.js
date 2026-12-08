/* Nanjing expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "nanjing";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "nanjing-museum", zh: "南京博物院", kind: "palace", palette: "mist", hours: 3, ticket: "free",
      photos: ["/uploads/real/nanjing-museum-1.jpg", "/uploads/real/nanjing-museum-2.jpg", "/uploads/real/nanjing-museum-3.jpg", "/uploads/real/nanjing-museum-4.jpg", "/uploads/real/nanjing-museum-5.jpg", "/uploads/real/nanjing-museum-6.jpg", "/uploads/real/nanjing-museum-7.jpg", "/uploads/real/nanjing-museum-8.jpg"], photoCredit: "User-provided",
      name: { en: "Nanjing Museum", es: "Museo de Nankín", ja: "南京博物院", ko: "난징 박물관", fr: "Musée de Nanjing", de: "Nanjing-Museum", ru: "Музей Нанкина", ar: "متحف نانجينغ" },
      blurb: {
        en: "One of China's largest museums, with galleries of bronze, porcelain, painting and Republican-era history.",
        es: "Uno de los mayores museos de China, con galerías de bronce, porcelana, pintura e historia republicana.",
        ja: "中国有数の規模を誇る博物館。青銅器、陶磁器、絵画、民国時代の歴史を展示します。",
        ko: "중국 최대 규모의 박물관 중 하나로 청동기, 도자기, 회화, 중화민국 역사를 전시합니다.",
        fr: "L'un des plus grands musées de Chine, avec des galeries de bronze, porcelaine, peinture et histoire républicaine.",
        de: "Eines der größten Museen Chinas mit Bronzen, Porzellan, Malerei und Geschichte der Republikzeit.",
        ru: "Один из крупнейших музеев Китая: бронза, фарфор, живопись и история республиканской эпохи.",
        ar: "من أكبر متاحف الصين، يضم قاعات للبرونز والخزف والرسم وتاريخ العصر الجمهوري."
      }
    },
    {
      id: "presidential-palace", zh: "总统府", kind: "palace", palette: "stone", hours: 2, ticket: "¥35", photosPending: true,
      photos: ["/uploads/real/bing-nj-palace-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Presidential Palace", es: "Palacio Presidencial", ja: "総統府", ko: "총통부", fr: "Palais présidentiel", de: "Präsidentenpalast", ru: "Президентский дворец", ar: "القصر الرئاسي" },
      blurb: {
        en: "The former seat of China's Republican government, set in gardens and halls beside the old city wall.",
        es: "Antigua sede del gobierno republicano chino, entre jardines y salones junto a la muralla.",
        ja: "中華民国政府の旧庁舎。古城壁沿いの庭園と建物が見どころです。",
        ko: "중화민국 정부의 옛 청사. 옛 성벽 옆 정원과 전각이 있습니다.",
        fr: "L'ancien siège du gouvernement républicain chinois, dans des jardins et bâtiments le long de la vieille muraille.",
        de: "Der ehemalige Sitz der chinesischen Republikregierung in Gärten und Hallen an der alten Stadtmauer.",
        ru: "Бывшая резиденция республиканского правительства Китая в садах и залах у старой городской стены.",
        ar: "المقر السابق للحكومة الجمهورية الصينية، يضم حدائق وقاعات بجوار السور القديم."
      }
    },
    {
      id: "laomendong", zh: "老门东", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nj-laomendong-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Laomendong", es: "Laomendong", ja: "老門東", ko: "라오먼둥", fr: "Laomendong", de: "Laomendong", ru: "Лаомэньдун", ar: "لاومندونغ" },
      blurb: {
        en: "A restored quarter of grey-brick lanes, courtyard houses, teahouses and traditional snacks south of the old wall.",
        es: "Un barrio restaurado de callejones de ladrillo gris, casas con patio, casas de té y aperitivos tradicionales.",
        ja: "古い城壁の南に広がる、灰色レンガの路地、四合院、茶館、伝統小吃の再開発地区。",
        ko: "옛 성벽 남쪽의 회색 벽돌 골목, 안뜰 집, 찻집, 전통 간식이 있는 복원 지구.",
        fr: "Un quartier restauré de ruelles en briques grises, maisons à cour, maisons de thé et snacks traditionnels.",
        de: "Ein restauriertes Viertel mit grauen Ziegelgassen, Hofhäusern, Teehäusern und traditionellen Snacks.",
        ru: "Восстановленный квартал серых кирпичных переулков, дворовых домов, чайных и традиционных закусок.",
        ar: "حي مرمم من أزقة الطوب الرمادي وبيوت بفناءات ومقاهي شاي ووجبات خفيفة تقليدية."
      }
    },
    {
      id: "jiming-temple", zh: "鸡鸣寺", kind: "temple", palette: "gold", hours: 1.5, ticket: "¥10", photosPending: true,
      photos: ["/uploads/real/bing-nj-jiming-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Jiming Temple", es: "Templo Jiming", ja: "鶏鳴寺", ko: "지밍사", fr: "Temple Jiming", de: "Jiming-Tempel", ru: "Храм Цзимин", ar: "معبد جيمينغ" },
      blurb: {
        en: "A hillside Buddhist temple known for its yellow walls, pagoda and spring cherry blossoms along the city wall.",
        es: "Un templo budista en una colina, conocido por sus muros amarillos, su pagoda y los cerezos en primavera.",
        ja: "黄色い壁と塔で知られる丘の上の仏教寺院。春は城壁沿いの桜が有名です。",
        ko: "노란 벽과 탑으로 유명한 언덕 위 불교 사원. 봄에는 성벽을 따라 벚꽃이 핍니다.",
        fr: "Un temple bouddhiste à flanc de colline, connu pour ses murs jaunes, sa pagode et les cerisiers au printemps.",
        de: "Ein buddhistischer Tempel am Hang, bekannt für gelbe Mauern, Pagode und Kirschblüten im Frühling.",
        ru: "Буддийский храм на склоне холма с жёлтыми стенами, пагодой и весенней сакурой у городской стены.",
        ar: "معبد بوذي على تل يشتهر بجدرانه الصفراء ومعبده وأزهار الكرز الربيعية قرب السور."
      }
    },
    {
      id: "xuanwu-lake", zh: "玄武湖", kind: "water", palette: "jade", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-nj-xuanwu-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Xuanwu Lake", es: "Lago Xuanwu", ja: "玄武湖", ko: "쉬안우호", fr: "Lac Xuanwu", de: "Xuanwu-See", ru: "Озеро Сюаньу", ar: "بحيرة شيوانوو" },
      blurb: {
        en: "A large imperial lake with causeways, lotus ponds and city-wall views, ideal for a slow walk or boat ride.",
        es: "Un gran lago imperial con pasarelas, estanques de loto y vistas a la muralla; ideal para pasear o navegar.",
        ja: "堤、蓮池、城壁の眺めがある広い皇家の湖。散歩やボートに最適です。",
        ko: "제방과 연못, 성벽 전망이 있는 큰 황실 호수. 산책과 보트에 좋습니다.",
        fr: "Un grand lac impérial avec chaussées, étangs de lotus et vues sur la muraille, idéal pour une promenade ou un bateau.",
        de: "Ein großer kaiserlicher See mit Dämmen, Lotusbecken und Blick auf die Stadtmauer, ideal für Spaziergänge oder Bootsfahrten.",
        ru: "Большое императорское озеро с дамбами, лотосовыми прудами и видом на стену; идеально для прогулки или лодки.",
        ar: "بحيرة إمبراطورية كبيرة بجسور وبِرَك لوتس وإطلالات على السور، مثالية للمشي أو القوارب."
      }
    },
    {
      id: "niushoushan", zh: "牛首山", kind: "mountain", palette: "stone", hours: 3, ticket: "¥98", photosPending: true,
      photos: ["/uploads/real/bing-nj-niushou-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Niushoushan", es: "Niushoushan", ja: "牛首山", ko: "뉴서우산", fr: "Niushoushan", de: "Niushoushan", ru: "Нюшоушань", ar: "نيوشوشان" },
      blurb: {
        en: "A Buddhist cultural park south of the city, with a striking underground palace and hilltop pagoda.",
        es: "Un parque cultural budista al sur de la ciudad, con un llamativo palacio subterráneo y una pagoda en la colina.",
        ja: "市南部の仏教文化公園。印象的な地下宮殿と丘の上の塔があります。",
        ko: "도시 남쪽의 불교 문화 공원. 인상적인 지하 궁전과 언덕 위 탑이 있습니다.",
        fr: "Un parc culturel bouddhiste au sud de la ville, avec un palais souterrain spectaculaire et une pagode sur la colline.",
        de: "Ein buddhistischer Kulturpark südlich der Stadt mit einem beeindruckenden unterirdischen Palast und einer Pagode auf dem Hügel.",
        ru: "Буддийский культурный парк к югу от города с эффектным подземным дворцом и пагодой на холме.",
        ar: "حديقة ثقافية بوذية جنوب المدينة، بها قصر تحت الأرض لافت ومعبد على التل."
      }
    },
    {
      id: "nanjing-massacre-memorial", zh: "侵华日军南京大屠杀遇难同胞纪念馆", kind: "palace", palette: "stone", hours: 3, ticket: "free",
      photos: ["/uploads/real/nanjing-memorial-1.jpg", "/uploads/real/nanjing-memorial-2.jpg", "/uploads/real/nanjing-memorial-3.jpg", "/uploads/real/nanjing-memorial-4.jpg", "/uploads/real/nanjing-memorial-5.jpg", "/uploads/real/nanjing-memorial-6.jpg", "/uploads/real/nanjing-memorial-7.jpg", "/uploads/real/nanjing-memorial-8.jpg", "/uploads/real/nanjing-memorial-9.jpg", "/uploads/real/nanjing-memorial-10.jpg", "/uploads/real/nanjing-memorial-11.jpg", "/uploads/real/nanjing-memorial-12.jpg", "/uploads/real/nanjing-memorial-13.jpg", "/uploads/real/nanjing-memorial-14.jpg", "/uploads/real/nanjing-memorial-15.jpg", "/uploads/real/nanjing-memorial-16.jpg", "/uploads/real/nanjing-memorial-17.jpg", "/uploads/real/nanjing-memorial-18.jpg", "/uploads/real/nanjing-memorial-19.jpg", "/uploads/real/nanjing-memorial-20.jpg", "/uploads/real/nanjing-memorial-21.jpg", "/uploads/real/nanjing-memorial-22.jpg", "/uploads/real/nanjing-memorial-23.jpg", "/uploads/real/nanjing-memorial-24.jpg", "/uploads/real/nanjing-memorial-25.jpg", "/uploads/real/nanjing-memorial-26.jpg", "/uploads/real/nanjing-memorial-27.jpg", "/uploads/real/nanjing-memorial-28.jpg", "/uploads/real/nanjing-memorial-29.jpg", "/uploads/real/nanjing-memorial-30.jpg", "/uploads/real/nanjing-memorial-31.jpg"], photoCredit: "China.com.cn",
      name: { en: "Memorial Hall of the Victims in Nanjing Massacre by Japanese Invaders", es: "Memorial de las Víctimas de la Masacre de Nankín", ja: "侵華日軍南京大虐殺遇難同胞紀念館", ko: "난징대학살 희생자 기념관", fr: "Mémorial des victimes du massacre de Nankin", de: "Gedenkstätte für die Opfer des Nanjing-Massakers", ru: "Мемориальный комплекс жертв Нанкинской резни", ar: "نصب ضحايا مذبحة نانجينغ التذكاري" },
      blurb: {
        en: "A solemn memorial and museum documenting the 1937 Nanjing Massacre, with a sculpture square, testimony walls, exhibition halls and a peace park. Visitors are asked to keep quiet and respectful.",
        es: "Un memorial y museo solemne que documenta la Masacre de Nankín de 1937, con plaza de esculturas, muros de testimonios, salas de exposición y parque de la paz. Se pide silencio y respeto.",
        ja: "1937年の南京大虐殺を伝える厳粛な記念館。彫刻広場、証言の壁、展示室、平和公園があります。静粛と敬意が求められます。",
        ko: "1937년 난징대학살을 기록한 엄숙한 기념관. 조각 광장, 증언의 벽, 전시실, 평화 공원이 있습니다. 정숙과 존중이 요구됩니다.",
        fr: "Un mémorial et musée solennel consacré au massacre de Nankin de 1937, avec place de sculptures, murs de témoignages, salles d'exposition et parc de la paix. Le silence et le respect sont demandés.",
        de: "Eine würdige Gedenkstätte und ein Museum zum Nanjing-Massaker von 1937 mit Skulpturenplatz, Zeugenmauern, Ausstellungshallen und Friedenspark. Besucher werden um Ruhe und Respekt gebeten.",
        ru: "Торжественный мемориал и музей, посвящённый Нанкинской резне 1937 года: площадь скульптур, стены свидетельств, выставочные залы и парк мира. Посетителей просят соблюдать тишину и уважение.",
        ar: "نصب تذكاري ومتحف مهيب يوثق مذبحة نانجينغ عام 1937، بساحة منحوتات وجدران شهادات وقاعات عرض وحديقة سلام. يُطلب من الزوار الهدوء والاحترام."
      }
    }
  );

  var memorialIndex = city.attractions.findIndex(function (a) { return a.id === "nanjing-massacre-memorial"; });
  if (memorialIndex > 0) city.attractions.unshift(city.attractions.splice(memorialIndex, 1)[0]);

  city.route = [
    { stops: [
      { id: "sun-yat-sen-mausoleum", hours: 2, transport: "taxi" },
      { id: "ming-xiaoling", hours: 2, transport: "taxi" },
      { id: "nanjing-museum", hours: 3, transport: "metro" }
    ] },
    { stops: [
      { id: "presidential-palace", hours: 2, transport: "metro" },
      { id: "jiming-temple", hours: 1.5, transport: "taxi" },
      { id: "xuanwu-lake", hours: 2, transport: "walk" }
    ] },
    { stops: [
      { id: "confucius-temple", hours: 2, transport: "metro" },
      { id: "laomendong", hours: 1.5, transport: "walk" }
    ] },
    { stops: [{ id: "niushoushan", hours: 3, transport: "taxi" }] },
    { stops: [{ id: "nanjing-massacre-memorial", hours: 3, transport: "metro" }] }
  ];
})();
