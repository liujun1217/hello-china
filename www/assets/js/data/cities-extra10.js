/* Hangzhou expansion: six popular attractions and a four-day route. */
(function () {
  "use strict";
  var city = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities || []).filter(function (c) {
    return c.id === "hangzhou";
  })[0];
  if (!city) return;

  city.attractions.push(
    {
      id: "leifeng-pagoda", zh: "雷峰塔", kind: "tower", palette: "dusk", hours: 1.5, ticket: "¥40", photosPending: true,
      photos: ["/uploads/real/bing-hz-leifeng-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Leifeng Pagoda", es: "Pagoda Leifeng", ja: "雷峰塔", ko: "레이펑탑", fr: "Pagode Leifeng", de: "Leifeng-Pagode", ru: "Пагода Лэйфэн", ar: "معبد ليفنغ" },
      blurb: {
        en: "A five-storey pagoda rebuilt over the ruins of the Song original, with a terrace looking across West Lake.",
        es: "Una pagoda de cinco pisos reconstruida sobre las ruinas de la original Song, con una terraza sobre el Lago del Oeste.",
        ja: "宋代の遺構の上に再建された五重塔。テラスから西湖を一望できます。",
        ko: "송나라 원래 터 위에 재건된 5층 탑. 테라스에서 서호를 내려다봅니다.",
        fr: "Une pagode à cinq niveaux reconstruite sur les ruines de l'original Song, avec une terrasse sur le lac de l'Ouest.",
        de: "Eine fünfstöckige, über den Ruinen des Song-Originals wiederaufgebaute Pagode mit Terrasse über dem Westsee.",
        ru: "Пятиярусная пагода, восстановленная на руинах сунского оригинала, с террасой над Западным озером.",
        ar: "معبد من خمسة طوابق أعيد بناؤه فوق أطلال الأصل من عهد سونغ، مع شرفة تطل على البحيرة الغربية."
      }
    },
    {
      id: "hefang-street", zh: "河坊街", kind: "lane", palette: "clay", hours: 1.5, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hz-hefang-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Hefang Street", es: "Calle Hefang", ja: "河坊街", ko: "허팡 거리", fr: "Rue Hefang", de: "Hefang-Straße", ru: "Улица Хэфан", ar: "شارع هيفانغ" },
      blurb: {
        en: "A restored Qing-era shopping street of teahouses, traditional pharmacies, snacks and souvenir shops.",
        es: "Una calle comercial restaurada de la era Qing con casas de té, farmacias tradicionales, aperitivos y souvenirs.",
        ja: "清代の商家街を再現した通り。茶館、老舗薬局、小吃、土産物店が並びます。",
        ko: "청나라 상점가를 복원한 거리. 찻집, 전통 약국, 간식, 기념품점이 있습니다.",
        fr: "Une rue commerçante restaurée de l'époque Qing avec maisons de thé, pharmacies, snacks et souvenirs.",
        de: "Eine restaurierte Einkaufsstraße aus der Qing-Zeit mit Teehäusern, Apotheken, Imbissen und Souvenirs.",
        ru: "Восстановленная торговая улица эпохи Цин: чайные, аптеки, закусочные и сувениры.",
        ar: "شارع تجاري مرمم من عهد تشينغ يضم مقاهي شاي وصيدليات تقليدية ووجبات خفيفة وتذكارات."
      }
    },
    {
      id: "xixi-wetland", zh: "西溪湿地", kind: "water", palette: "jade", hours: 4, ticket: "¥80", photosPending: true,
      photos: ["/uploads/real/bing-hz-xixi-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Xixi Wetland", es: "Humedal de Xixi", ja: "西溪湿地", ko: "시시 습지", fr: "Zone humide de Xixi", de: "Xixi-Feuchtgebiet", ru: "Водно-болотные угодья Сиси", ar: "مستنقعات شي شي" },
      blurb: {
        en: "A quiet network of reed-lined waterways, boardwalks and birdlife on the edge of the city; allow half a day.",
        es: "Una red tranquila de canales con juncos, pasarelas y aves en el borde de la ciudad; reserva medio día.",
        ja: "市街の外れにある、葦の水路、木道、野鳥の静かな湿地。半日ほど見ておきたい場所です。",
        ko: "도시 외곽의 갈대 수로와 나무 산책로, 물새가 있는 조용한 습지. 반나절 코스로 좋습니다.",
        fr: "Un réseau tranquille de canaux bordés de roseaux, passerelles et oiseaux en bord de ville ; prévoyez une demi-journée.",
        de: "Ein ruhiges Netz aus schilfgesäumten Wasserwegen, Stegen und Vogelwelt am Stadtrand; planen Sie einen halben Tag ein.",
        ru: "Тихая сеть каналов с камышом, настилами и птицами на окраине города; закладывайте полдня.",
        ar: "شبكة هادئة من القنوات المحاطة بالبردي والممرات الخشبية والطيور على أطراف المدينة؛ خصص نصف يوم."
      }
    },
    {
      id: "songcheng", zh: "宋城", kind: "park", palette: "festival", hours: 4, ticket: "from ¥320", photosPending: true,
      photos: ["/uploads/real/bing-hz-songcheng-2.jpg"], photoCredit: "Bing Images",
      name: { en: "Songcheng Park", es: "Parque Songcheng", ja: "宋城", ko: "쑹청", fr: "Parc Songcheng", de: "Songcheng-Park", ru: "Парк Сунчэн", ar: "حديقة سونغتشنغ" },
      blurb: {
        en: "A Song-dynasty-themed park with street performances, costume shows and the large 'Romance of the Song Dynasty' spectacle.",
        es: "Un parque temático de la dinastía Song con espectáculos callejeros, trajes y el gran espectáculo 'Romance de la dinastía Song'.",
        ja: "宋代をテーマにしたテーマパーク。街頭演芸、衣装ショー、大型公演「宋城千古情」があります。",
        ko: "송나라를 테마로 한 공원. 거리 공연, 의상 쇼, 대형 공연 '송성천고정'이 있습니다.",
        fr: "Un parc sur le thème des Song avec spectacles de rue, costumes et le grand spectacle « Romance de la dynastie Song ».",
        de: "Ein Themenpark zur Song-Zeit mit Straßenaufführungen, Kostümshows und der großen Show „Romanze der Song-Dynastie“.",
        ru: "Парк в стиле эпохи Сун с уличными представлениями, костюмированными шоу и большим спектаклем «Романтика династии Сун».",
        ar: "حديقة بطابع عهد سونغ مع عروض شارع وأزياء وعرض كبير بعنوان «رومانسية عهد سونغ»."
      }
    },
    {
      id: "grand-canal-gongchen", zh: "京杭大运河·拱宸桥", kind: "water", palette: "dusk", hours: 2, ticket: "free", photosPending: true,
      photos: ["/uploads/real/bing-hz-canal-3.jpg"], photoCredit: "Bing Images",
      name: { en: "Grand Canal & Gongchen Bridge", es: "Gran Canal y puente Gongchen", ja: "京杭大運河・拱宸橋", ko: "대운하·궁천교", fr: "Grand Canal et pont Gongchen", de: "Großer Kanal & Gongchen-Brücke", ru: "Великий канал и мост Гунчэнь", ar: "القناة الكبرى وجسر غونغتشين" },
      blurb: {
        en: "The southern end of the Grand Canal, with a stone arch bridge, canal boats and a small museum.",
        es: "El extremo sur del Gran Canal, con un puente de arco de piedra, barcos y un pequeño museo.",
        ja: "大運河の南端。石造アーチ橋、運河船、小さな博物館があります。",
        ko: "대운하의 남단. 석조 아치교, 운하 배, 작은 박물관이 있습니다.",
        fr: "L'extrémité sud du Grand Canal, avec un pont en arc de pierre, des bateaux et un petit musée.",
        de: "Das Südende des Großen Kanals mit Steinbogenbrücke, Kanalbooten und einem kleinen Museum.",
        ru: "Южный конец Великого канала с каменным арочным мостом, лодками и небольшим музеем.",
        ar: "الطرف الجنوبي للقناة الكبرى، مع جسر حجري مقوس وقوارب قناة ومتحف صغير."
      }
    },
    {
      id: "liuhe-pagoda", zh: "六和塔", kind: "tower", palette: "stone", hours: 1.5, ticket: "¥20", photosPending: true,
      photos: ["/uploads/real/bing-hz-liuhe-1.jpg"], photoCredit: "Bing Images",
      name: { en: "Liuhe Pagoda", es: "Pagoda Liuhe", ja: "六和塔", ko: "류허탑", fr: "Pagode Liuhe", de: "Liuhe-Pagode", ru: "Пагода Люхэ", ar: "معبد ليوخه" },
      blurb: {
        en: "A Song-dynasty brick-and-wood pagoda on a wooded hill above the Qiantang River, with river views.",
        es: "Una pagoda Song de ladrillo y madera en una colina sobre el río Qiantang, con vistas al río.",
        ja: "銭塘江を見下ろす丘の上にある宋時代の煉瓦と木の塔。川の眺めが楽しめます。",
        ko: "첸탕강 위 언덕에 있는 송나라 벽돌·목조 탑. 강 전망이 좋습니다.",
        fr: "Une pagode Song en brique et bois sur une colline boisée au-dessus du fleuve Qiantang, avec vue sur l'eau.",
        de: "Eine Song-Pagode aus Ziegel und Holz auf einem bewaldeten Hügel über dem Qiantang-Fluss mit Flussblick.",
        ru: "Сунская кирпично-деревянная пагода на лесистом холме над рекой Цяньтан с видом на воду.",
        ar: "معبد من عهد سونغ من الطوب والخشب على تل مشجر فوق نهر تشيانتانغ، مع إطلالة على النهر."
      }
    }
  );

  city.route = [
    { stops: [
      { id: "west-lake", hours: 2.5, transport: "walk" },
      { id: "leifeng-pagoda", hours: 1.5, transport: "walk" },
      { id: "hefang-street", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "lingyin-temple", hours: 2, transport: "taxi" },
      { id: "longjing-tea", hours: 1.5, transport: "taxi" },
      { id: "liuhe-pagoda", hours: 1.5, transport: "taxi" }
    ] },
    { stops: [
      { id: "xixi-wetland", hours: 4, transport: "taxi" },
      { id: "grand-canal-gongchen", hours: 2, transport: "metro" }
    ] },
    { stops: [{ id: "songcheng", hours: 4, transport: "taxi" }] }
  ];
})();
