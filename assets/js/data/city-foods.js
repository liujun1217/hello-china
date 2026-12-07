/* City-specific food introductions. English descriptions are intentionally
   concise; Chinese dish names are shown alongside for ordering. */
(function () {
  "use strict";
  function F(zh, en, desc, image, credit) { var o = { zh: zh, en: en, desc: desc }; if (image) o.image = image; if (credit) o.credit = credit; return o; }
  var M = {
    beijing: [
      F("北京烤鸭", "Peking duck", "Crisp lacquered duck carved at the table, served with thin pancakes, spring onion and sweet bean sauce."),
      F("炸酱面", "Zhajiang noodles", "Springy noodles tossed with a savoury fermented bean sauce, cucumber and fresh vegetables."),
      F("煎饼果子", "Jianbing", "A crisp savoury breakfast crepe with egg, herbs and a crunchy fried cracker inside.", "/uploads/real/food-jianbing.jpg", "Wikimedia Commons (CC BY 2.0)"),
      F("卤煮火烧", "Luzhu huoshao", "A hearty bowl of pork offal, tofu and baked wheaten cake simmered in a rich, savoury broth.", "/uploads/real/beijing-luzhu.jpg", "User provided"),
      F("炒肝", "Chaogan", "A thick, savoury breakfast soup of pork liver and intestine, thickened with starch and served with baozi.", "/uploads/real/beijing-chaogan.jpg", "User provided"),
      F("爆肚", "Baodu", "Quick-boiled lamb or beef tripe served with a sesame-paste, garlic and chilli dip.", "/uploads/real/beijing-baodu-clean.jpg", "User provided"),
      F("豌豆黄", "Wandouhuang", "A smooth, lightly sweet pea-flour cake, a classic Beijing summer snack.", "/uploads/real/beijing-wandouhuang-clean.jpg", "User provided"),
      F("驴打滚", "Lvdagun", "Glutinous rice rolled around red-bean paste and dusted with roasted soybean flour.", "/uploads/real/beijing-lvdagun.jpg", "User provided"),
      F("铜锅涮肉", "Copper-pot lamb hotpot", "Thin slices of lamb quickly cooked in a clear copper-pot broth, dipped in sesame sauce.", "/uploads/real/beijing-tongguo.jpg", "User provided"),
      F("门钉肉饼", "Mending meat pie", "A thick, juicy pan-fried beef or lamb pie with a crisp, golden crust.", "/uploads/real/beijing-mending.jpg", "User provided"),
      F("冰糖葫芦", "Tanghulu", "Skewers of hawthorn berries coated in a glossy, crackling sugar glaze.", "/uploads/real/beijing-tanghulu.jpg", "User provided"),
    ],
    shanghai: [
      F("小笼包", "Xiaolongbao", "Thin-skinned steamed dumplings filled with pork and hot soup; bite a hole first.", "/uploads/real/bing-xiaolong-2.jpg", "Bing Images"),
      F("生煎包", "Shengjian bao", "Pan-fried pork buns with a crisp base and sesame-scallion topping."),
      F("红烧肉", "Red-braised pork", "Sweet-savoury pork belly slow-cooked with soy and rock sugar until glossy.", "/uploads/real/bing-hongshao-3.jpg", "Bing Images"),
      F("排骨年糕", "Pork chop with rice cakes", "A fried pork chop and chewy rice cakes under a sweet-savoury sauce.", "/uploads/real/bing-paigu-2.jpg", "Bing Images"),
      F("葱油拌面", "Scallion-oil noodles", "Springy noodles tossed in fragrant scallion oil and soy sauce.", "/uploads/real/bing-congyou-2.jpg", "Bing Images"),
      F("油爆虾", "Oil-braised shrimp", "Crisp river shrimp glazed with a sweet-salty soy sauce.", "/uploads/real/bing-youbao-3.jpg", "Bing Images"),
      F("白斩鸡", "White-cut chicken", "Poached chicken served cold with a ginger-scallion soy dip.", "/uploads/real/bing-baizhan-1.jpg", "Bing Images"),
      F("腌笃鲜", "Yanduxian soup", "Spring bamboo shoots, fresh pork and cured ham simmered into a milky broth.", "/uploads/real/bing-yandu-4.jpg", "Bing Images"),
      F("蟹壳黄", "Xiekehuang pastry", "A flaky sesame-crusted pastry, available sweet or savoury.", "/uploads/real/bing-xieke-2.jpg", "Bing Images"),
      F("鲜肉月饼", "Fresh-pork mooncake", "A flaky mooncake filled with juicy pork, best eaten warm.", "/uploads/real/bing-yuebing-1.jpg", "Bing Images"),
      F("青团", "Qingtuan", "A spring mugwort rice ball filled with sweet red-bean paste.", "/uploads/real/bing-qingtuan-1.jpg", "Bing Images"),
    ],
    xian: [
      F("肉夹馍", "Roujiamo", "A Chinese-style pulled-pork sandwich in a warm flatbread, often called a Chinese hamburger.", "/uploads/real/bing-xian-roujiamo-3.jpg", "Bing Images"),
      F("油泼面", "Biangbiang noodles", "Wide hand-pulled noodles with chilli, garlic and sizzling hot oil.", "/uploads/real/bing-xian-youpo-3.jpg", "Bing Images"),
      F("羊肉泡馍", "Yangrou paomo", "Crumbled flatbread soaked in a rich lamb broth, eaten with pickled garlic.", "/uploads/real/bing-xian-paomo-1.jpg", "Bing Images"),
      F("凉皮", "Liangpi", "Cool wheat or rice noodles dressed with chilli oil, vinegar, cucumber and sesame.", "/uploads/real/bing-xian-liangpi-1.jpg", "Bing Images"),
      F("肉丸胡辣汤", "Meatball hulatang", "A peppery Xi'an breakfast soup with beef meatballs, vegetables and a thick, warming broth.", "/uploads/real/bing-xian-hulatang-2.jpg", "Bing Images"),
      F("岐山臊子面", "Qishan saozi noodles", "Thin noodles in a sour-spicy broth with minced pork, egg, tofu and vegetables.", "/uploads/real/bing-xian-saozi-2.jpg", "Bing Images"),
      F("葫芦头泡馍", "Hulutou paomo", "A richer paomo made with pork intestine and tripe in a deep, savoury broth.", "/uploads/real/bing-xian-hulutou-1.jpg", "Bing Images"),
      F("甑糕", "Zenggao", "A sweet steamed cake of glutinous rice, red dates and kidney beans.", "/uploads/real/bing-xian-zenggao-1.jpg", "Bing Images"),
      F("黄桂柿子饼", "Persimmon cake", "A soft, sweet cake made from persimmon and flour, often filled with sugar and nuts.", "/uploads/real/bing-xian-shizi-2.jpg", "Bing Images"),
      F("酸汤水饺", "Sour-soup dumplings", "Beef or lamb dumplings served in a tangy, chilli-laced vinegar broth.", "/uploads/real/bing-xian-suantang-1.jpg", "Bing Images"),
      F("冰峰汽水", "Bingfeng orange soda", "Xi'an's iconic local orange soda, the classic partner for roujiamo and noodles.", "/uploads/real/bing-xian-bingfeng-1.jpg", "Bing Images"),
    ],
    chengdu: [
      F("麻婆豆腐", "Mapo tofu", "Silken tofu in a numbing, spicy chilli-bean sauce with minced beef.", "/uploads/real/bing-cd-mapo-3.jpg", "Bing Images"),
      F("四川火锅", "Sichuan hotpot", "A bubbling chilli-oil hotpot for dipping meat, vegetables and tofu.", "/uploads/real/bing-cd-hotpot-3.jpg", "Bing Images"),
      F("担担面", "Dandan noodles", "Springy noodles with sesame paste, chilli oil, pork crumbs and preserved vegetables.", "/uploads/real/bing-cd-dandan-2.jpg", "Bing Images"),
      F("夫妻肺片", "Couples' lung slices", "Thin slices of beef and offal in a numbing chilli-oil sauce with peanuts and coriander.", "/uploads/real/bing-cd-feipian-2-clean.jpg", "Bing Images"),
      F("钟水饺", "Zhong dumplings", "Pork dumplings dressed with sweet soy, garlic and chilli oil.", "/uploads/real/bing-cd-zhongshuijiao-1.jpg", "Bing Images"),
      F("龙抄手", "Long chaoshou", "Silky Sichuan wontons in a light, peppery broth.", "/uploads/real/bing-cd-longchaoshou-1.jpg", "Bing Images"),
      F("赖汤圆", "Lai tangyuan", "Soft glutinous-rice balls filled with sweet black sesame paste.", "/uploads/real/bing-cd-laitangyuan-3.jpg", "Bing Images"),
      F("甜水面", "Sweet-water noodles", "Thick, chewy noodles with sweet soy, chilli oil, garlic and peanuts.", "/uploads/real/bing-cd-tianshuimian-1.jpg", "Bing Images"),
      F("钵钵鸡", "Bobo chicken", "Cold skewers of chicken, vegetables and offal dipped in a chilled chilli-oil broth.", "/uploads/real/bing-cd-bobobo-2.jpg", "Bing Images"),
      F("兔头", "Rabbit head", "A Chengdu night-market favourite, braised with chilli, ginger and spices.", "/uploads/real/bing-cd-tutou-1.jpg", "Bing Images"),
      F("回锅肉", "Twice-cooked pork", "Pork belly boiled then stir-fried with leeks and fermented bean sauce.", "/uploads/real/bing-cd-huiguorou-2.jpg", "Bing Images"),
    ],
    guilin: [
      F("桂林米粉", "Guilin rice noodles", "Rice noodles with braised beef, crunchy peanuts and a savoury broth."),
      F("啤酒鱼", "Beer fish", "Fresh river fish simmered with beer, tomato and chilli, a Yangshuo favourite."),
      F("荔浦芋扣肉", "Taro pork", "Layered pork belly and fluffy taro steamed until tender and rich."),
      F("恭城油茶", "Gongcheng oil tea", "A savoury tea soup with puffed rice, peanuts and spring onion, served with snacks.", "/uploads/real/bing-gl-oiltea-1.jpg", "Bing Images"),
      F("桂林田螺", "Guilin river snails", "Spicy stir-fried river snails with chilli, garlic and perilla.", "/uploads/real/bing-gl-snail-1.jpg", "Bing Images"),
      F("马蹄糕", "Water-chestnut cake", "A translucent, bouncy cake made with fresh water chestnut and sugar.", "/uploads/real/bing-gl-waterchestnut-2.jpg", "Bing Images"),
      F("桂林松糕", "Guilin sponge cake", "A soft steamed rice cake with a light sweetness, often eaten for breakfast.", "/uploads/real/bing-gl-spongecake-2.jpg", "Bing Images"),
      F("全州醋血鸭", "Quanzhou vinegar-blood duck", "Duck braised with vinegar and duck blood, a bold Guangxi country dish.", "/uploads/real/bing-gl-vinegarduck-2.jpg", "Bing Images"),
      F("阳朔糍粑", "Yangshuo ciba", "Pounded glutinous rice cakes, grilled or fried and coated with sugar or soy.", "/uploads/real/bing-gl-ciba-3.jpg", "Bing Images"),
      F("白果炖老鸭", "Ginkgo duck soup", "A clear, slow-cooked duck soup with ginkgo nuts and ginger.", "/uploads/real/bing-gl-ginkgo-3.jpg", "Bing Images"),
    ],
    hangzhou: [
      F("东坡肉", "Dongpo pork", "Caramelised pork belly named after poet Su Dongpo, best with steamed buns.", "/uploads/real/bing-hz-dongpo-1.jpg", "Bing Images"),
      F("西湖醋鱼", "West Lake vinegar fish", "Poached river fish dressed with a sweet-sour vinegar sauce.", "/uploads/real/bing-hz-vinegarfish-1.jpg", "Bing Images"),
      F("叫花鸡", "Beggar's chicken", "Chicken wrapped in lotus leaves and clay, then baked until fragrant.", "/uploads/real/bing-hz-beggar-3.jpg", "Bing Images"),
      F("龙井虾仁", "Longjing shrimp", "River shrimp stir-fried with tender Longjing tea leaves.", "/uploads/real/bing-hz-longjingxiaren-3.jpg", "Bing Images"),
      F("片儿川", "Pian'erchuan noodles", "Hangzhou noodles with sliced pork, bamboo shoots and preserved greens.", "/uploads/real/bing-hz-pianer-1.jpg", "Bing Images"),
      F("虾爆鳝面", "Shrimp and eel noodles", "Noodles topped with crisp eel and fresh river shrimp in a savoury broth.", "/uploads/real/bing-hz-xiabaoshan-2.jpg", "Bing Images"),
      F("定胜糕", "Dingsheng cake", "A soft pink rice cake with a sweet bean filling, traditionally given for good luck.", "/uploads/real/bing-hz-dingsheng-2.jpg", "Bing Images"),
      F("葱包桧", "Congbaohui", "A crisp pancake rolled around scallion and fried dough, brushed with sweet bean sauce.", "/uploads/real/bing-hz-congbao-3.jpg", "Bing Images"),
      F("猫耳朵", "Mao'erduo", "Small ear-shaped noodles, stir-fried or served in soup with pork and vegetables.", "/uploads/real/bing-hz-maoerduo-2.jpg", "Bing Images"),
      F("桂花糖藕", "Osmanthus lotus root", "Lotus root stuffed with glutinous rice, steamed and glazed with osmanthus syrup.", "/uploads/real/bing-hz-tangou-3.jpg", "Bing Images"),
      F("杭州酱鸭", "Hangzhou soy duck", "Air-dried duck braised in soy and spices, served cold or warm.", "/uploads/real/bing-hz-jiangya-2.jpg", "Bing Images"),
    ],
    "hong-kong": [
      F("点心", "Dim sum", "Bite-sized steamed and fried snacks, from har gow to siu mai, served with tea.", "/uploads/real/bing-hk-dimsum-3.jpg", "Bing Images"),
      F("烧鹅", "Roast goose", "Cantonese roast goose with crisp skin and a glossy five-spice glaze.", "/uploads/real/bing-gz-roastgoose-2.jpg", "Bing Images", "/uploads/real/bing-hk-roastgoose-2.jpg", "Bing Images"),
      F("鸡蛋仔", "Egg waffles", "Bubble-shaped waffles, crisp outside and soft inside, a classic street snack.", "/uploads/real/bing-hk-waffle-3.jpg", "Bing Images"),
      F("菠萝包", "Pineapple bun", "A soft milk bun with a crackly sweet topping, often split and filled with butter.", "/uploads/real/bing-hk-pineapple-1.jpg", "Bing Images"),
      F("蛋挞", "Egg tart", "A flaky pastry shell filled with silky baked egg custard.", "/uploads/real/bing-hk-eggtart-1.jpg", "Bing Images"),
      F("云吞面", "Wonton noodles", "Thin egg noodles with pork-and-shrimp wontons in a light prawn broth.", "/uploads/real/bing-hk-wonton-2.jpg", "Bing Images"),
      F("叉烧", "Char siu", "Cantonese barbecue pork with a sticky honey-soy glaze.", "/uploads/real/bing-hk-charsiu-2.jpg", "Bing Images"),
      F("咖喱鱼蛋", "Curry fish balls", "Springy fish balls simmered in a fragrant curry sauce, a street-stall staple.", "/uploads/real/bing-hk-fishball-2.jpg", "Bing Images"),
      F("煲仔饭", "Claypot rice", "Rice cooked in a clay pot with toppings such as sausage, chicken or preserved meat.", "/uploads/real/bing-hk-claypot-3.jpg", "Bing Images"),
      F("丝袜奶茶", "Hong Kong milk tea", "Strong black tea blended with evaporated milk, served hot or iced.", "/uploads/real/bing-hk-milktea-3.jpg", "Bing Images"),
      F("杨枝甘露", "Mango pomelo sago", "A chilled dessert of mango, pomelo, sago and coconut milk.", "/uploads/real/bing-hk-mango-3.jpg", "Bing Images"),
    ],
    macau: [
      F("葡式蛋挞", "Portuguese egg tart", "Caramelised custard tart with a flaky base, best warm from the oven.", "/uploads/real/bing-mo-eggtart-1.jpg", "Bing Images"),
      F("猪扒包", "Pork chop bun", "A juicy pork chop in a crusty roll, Macau's favourite quick bite.", "/uploads/real/bing-mo-porkbun-3.jpg", "Bing Images"),
      F("非洲鸡", "African chicken", "Roast chicken in a rich coconut, chilli and peanut sauce.", "/uploads/real/bing-mo-african-3.jpg", "Bing Images"),
      F("水蟹粥", "Crab congee", "A silky rice congee with fresh crab, ginger and spring onion.", "/uploads/real/bing-mo-crabcongee-3.jpg", "Bing Images"),
      F("葡国鸡", "Portuguese chicken", "Chicken baked with coconut milk, turmeric, potato and olives.", "/uploads/real/bing-mo-portuguese-1.jpg", "Bing Images"),
      F("马介休球", "Bacalhau balls", "Crisp salt-cod and potato croquettes, a Portuguese-Macanese classic.", "/uploads/real/bing-mo-bacalhau-3.jpg", "Bing Images"),
      F("木糠布丁", "Serradura", "A chilled layered dessert of whipped cream and crumbled biscuits.", "/uploads/real/bing-mo-serradura-1.jpg", "Bing Images"),
      F("杏仁饼", "Almond cake", "A crisp, crumbly almond cookie, Macau's most popular souvenir snack.", "/uploads/real/bing-mo-almond-2.jpg", "Bing Images"),
      F("澳门肉干", "Macau jerky", "Sweet-savoury dried pork or beef, grilled and sold by weight.", "/uploads/real/bing-mo-jerky-1.jpg", "Bing Images"),
      F("大菜糕", "Agar jelly", "A cool, translucent jelly made from agar, often flavoured with coconut or fruit.", "/uploads/real/bing-mo-agar-1.jpg", "Bing Images"),
      F("花生糖", "Peanut candy", "Crunchy peanut brittle made with caramelised sugar, a Macau street sweet.", "/uploads/real/bing-mo-peanutcandy-1.jpg", "Bing Images"),
    ],
    taipei: [
      F("牛肉面", "Beef noodle soup", "Tender beef and chewy noodles in a deep, spiced broth.", "/uploads/real/bing-tp-beefnoodle-2.jpg", "Bing Images"),
      F("蚵仔煎", "Oyster omelette", "Oysters, egg and greens in a soft starch omelette with sweet sauce.", "/uploads/real/bing-tp-oyster-1.jpg", "Bing Images"),
      F("刨冰", "Shaved ice", "Mounds of ice with fruit, beans and condensed milk, perfect in summer.", "/uploads/real/bing-tp-shavedice-1.jpg", "Bing Images"),
      F("小笼包", "Xiaolongbao", "Thin-skinned steamed pork dumplings filled with hot soup.", "/uploads/real/bing-tp-xiaolongbao-3.jpg", "Bing Images"),
      F("卤肉饭", "Braised pork rice", "Minced pork braised in soy and five-spice, served over rice.", "/uploads/real/bing-tp-lurou-3.jpg", "Bing Images"),
      F("珍珠奶茶", "Bubble tea", "Milk tea with chewy tapioca pearls, Taiwan's most famous drink.", "/uploads/real/bing-tp-bubbletea-3.jpg", "Bing Images"),
      F("凤梨酥", "Pineapple cake", "A buttery pastry filled with sweet-tart pineapple jam.", "/uploads/real/bing-tp-pineapplecake-3.jpg", "Bing Images"),
      F("大肠包小肠", "Sausage in sticky rice", "A grilled pork sausage wrapped in glutinous rice and pickles.", "/uploads/real/bing-tp-sausage-1.jpg", "Bing Images"),
      F("盐酥鸡", "Popcorn chicken", "Crisp Taiwanese fried chicken bites with pepper and basil.", "/uploads/real/bing-tp-popcorn-2.jpg", "Bing Images"),
      F("阿宗面线", "Oyster vermicelli", "A thick, savoury vermicelli soup with oysters and intestine.", "/uploads/real/bing-tp-vermicelli-3.jpg", "Bing Images"),
      F("芋圆", "Taro balls", "Chewy taro and sweet-potato balls served in a sweet soup or shaved ice.", "/uploads/real/bing-tp-taro-1.jpg", "Bing Images"),
    ],
    nanjing: [
      F("盐水鸭", "Salted duck", "Cold sliced duck with a delicate salt-and-anise flavour.", "/uploads/real/bing-nj-yanshui-2.jpg", "Bing Images"),
      F("鸭血粉丝汤", "Duck blood vermicelli soup", "A warming bowl of glass noodles, duck blood, tofu and offal.", "/uploads/real/bing-nj-yaxue-3.jpg", "Bing Images"),
      F("南京汤包", "Nanjing soup dumplings", "Juicy pork dumplings with a rich broth inside.", "/uploads/real/bing-nj-tangbao-2.jpg", "Bing Images"),
      F("牛肉锅贴", "Beef potstickers", "Crisp-bottomed beef dumplings, a Nanjing breakfast favourite.", "/uploads/real/bing-nj-guotie-1.jpg", "Bing Images"),
      F("皮肚面", "Pork-skin noodles", "Noodles with fried pork skin, meatballs, egg and vegetables in a savoury broth.", "/uploads/real/bing-nj-pidu-2.jpg", "Bing Images"),
      F("桂花糖芋苗", "Osmanthus taro", "Soft taro pieces in a sweet osmanthus-scented syrup.", "/uploads/real/bing-nj-yumiao-2.jpg", "Bing Images"),
      F("赤豆元宵", "Red-bean tangyuan", "Chewy glutinous rice balls in a warm sweet red-bean soup.", "/uploads/real/bing-nj-yuanxiao-3.jpg", "Bing Images"),
      F("梅花糕", "Plum cake", "A soft rice-flour cake topped with red dates, nuts and colourful sugar strands.", "/uploads/real/bing-nj-meihua-1.jpg", "Bing Images"),
      F("什锦豆腐涝", "Tofu pudding", "Silky tofu pudding with pickles, peanuts, coriander and chilli oil.", "/uploads/real/bing-nj-doufu-2.jpg", "Bing Images"),
      F("南京烤鸭", "Nanjing roast duck", "Roast duck with crisp skin, often served with a sweet-savoury sauce.", "/uploads/real/bing-nj-kaoya-1.jpg", "Bing Images"),
      F("南京板鸭", "Nanjing pressed duck", "Salt-cured, pressed duck with a firm texture and deep savoury flavour.", "/uploads/real/bing-nj-banya-1.jpg", "Bing Images"),
    ],
    wuxi: [
      F("无锡酱排骨", "Wuxi braised ribs", "Sweet, sticky pork ribs slow-braised in soy and sugar.", "/uploads/real/bing-wx-ribs-1.jpg", "Bing Images"),
      F("无锡小笼", "Wuxi xiaolongbao", "Sweeter, larger soup dumplings typical of Wuxi.", "/uploads/real/bing-wx-xiaolong-1.jpg", "Bing Images"),
      F("太湖三白", "Taihu's three whites", "Fresh white fish and shrimp from Lake Tai, simply cooked.", "/uploads/real/bing-wx-threewhites-3.jpg", "Bing Images"),
      F("玉兰饼", "Yulan cake", "A crisp fried rice-flour cake filled with sweet or savoury filling.", "/uploads/real/bing-wx-yulan-1.jpg", "Bing Images"),
      F("油面筋塞肉", "Stuffed gluten balls", "Fried gluten balls filled with pork and braised in a savoury sauce.", "/uploads/real/bing-wx-gluten-1.jpg", "Bing Images"),
      F("无锡馄饨", "Wuxi wontons", "Thin-skinned pork wontons in a light, savoury broth.", "/uploads/real/bing-wx-wonton-3.jpg", "Bing Images"),
      F("梅花糕", "Plum cake", "A soft rice-flour cake topped with red dates, nuts and sugar strands.", "/uploads/real/bing-wx-plumcake-1.jpg", "Bing Images"),
      F("太湖银鱼炒蛋", "Silver-fish omelette", "Tiny Taihu silverfish stir-fried with egg, a local spring dish.", "/uploads/real/bing-wx-silverfish-3.jpg", "Bing Images"),
      F("阳山水蜜桃", "Yangshan peach", "Juicy, fragrant peaches from Yangshan, best in summer.", "/uploads/real/bing-wx-peach-1.jpg", "Bing Images"),
      F("宜兴乌米饭", "Yixing black rice", "Glutinous rice coloured with leaves, served sweet or savoury.", "/uploads/real/bing-wx-blackrice-3.jpg", "Bing Images"),
      F("无锡糖芋头", "Sweet taro", "Small taro cooked in a sweet osmanthus syrup.", "/uploads/real/bing-wx-taro-1.jpg", "Bing Images"),
    ],
    xuzhou: [
      F("地锅鸡", "Earth-pot chicken", "Chicken braised in a heavy pot with flatbread strips around the edge."),
      F("把子肉", "Bazi pork", "Soy-braised pork belly served over rice, a local comfort food."),
      F("蜜三刀", "Misandao pastry", "Sweet fried pastry wedges glazed with syrup and sesame."),
      F("徐州辣汤", "Xuzhou spicy soup", "A peppery breakfast soup with noodles, tofu skin and vegetables.", "/uploads/real/bing-xz-latang-1.jpg", "Bing Images"),
      F("烙馍", "Luomo flatbread", "A thin, chewy griddle bread, often wrapped around meat and vegetables.", "/uploads/real/bing-xz-luomo-1.jpg", "Bing Images"),
      F("小孩酥", "Xiaohaisu candy", "A crunchy peanut-and-sesame candy, a traditional Xuzhou sweet.", "/uploads/real/bing-xz-xiaohaisu-1.jpg", "Bing Images"),
      F("羊方藏鱼", "Lamb with fish", "A traditional dish of fish stuffed inside lamb and slow-braised.", "/uploads/real/bing-xz-yangfang-2.jpg", "Bing Images"),
      F("徐州烧烤", "Xuzhou barbecue", "Charcoal-grilled lamb skewers and offal, a popular late-night meal.", "/uploads/real/bing-xz-bbq-2.jpg", "Bing Images"),
      F("八股油条", "Eight-strand youtiao", "A twisted fried dough stick, crisp outside and airy inside.", "/uploads/real/bing-xz-youtiao-3.jpg", "Bing Images"),
    ],
    changzhou: [
      F("天目湖鱼头", "Tianmu Lake fish head", "A rich fish-head soup from Tianmu Lake, served with noodles."),
      F("银丝面", "Silver-thread noodles", "Very fine noodles in a clear, savoury broth."),
      F("常州大麻糕", "Changzhou sesame cake", "Flaky sweet or savoury pastry topped with sesame seeds."),
      F("常州萝卜干", "Changzhou pickled radish", "Crisp, savoury pickled radish strips, a local breakfast side.", "/uploads/real/bing-cz-radish-2.jpg", "Bing Images"),
      F("溧阳扎肝", "Liyang zhagan", "Pork, liver and tofu skin tied together and braised in soy sauce.", "/uploads/real/bing-cz-zhagan-1.jpg", "Bing Images"),
      F("常州糟扣肉", "Changzhou fermented pork", "Pork belly steamed with fermented rice wine lees until tender.", "/uploads/real/bing-cz-zaokou-3.jpg", "Bing Images"),
      F("横山桥百叶", "Hengshanqiao tofu skin", "Silky tofu skin strips served in a savoury broth or stir-fry.", "/uploads/real/bing-cz-baiye-1.jpg", "Bing Images"),
      F("焦溪羊肉", "Jiaoxi lamb", "Tender lamb slow-cooked in a clear, warming soup.", "/uploads/real/bing-cz-lamb-1.jpg", "Bing Images"),
      F("常州虾饼", "Changzhou shrimp cake", "A crisp fried cake studded with small river shrimp.", "/uploads/real/bing-cz-shrimp-2.jpg", "Bing Images"),
    ],
    suzhou: [
      F("松鼠桂鱼", "Squirrel fish", "Sweet-and-sour deboned fish shaped like a squirrel, a Suzhou banquet classic."),
      F("苏式汤面", "Suzhou noodles", "Fine noodles in a light broth with toppings such as braised pork or shrimp."),
      F("生煎", "Shengjian", "Juicy pan-fried pork buns with a crisp sesame base."),
      F("响油鳝糊", "Sizzling eel", "Shredded eel stir-fried in soy and topped with sizzling hot oil.", "/uploads/real/bing-su-eel-1.jpg", "Bing Images"),
      F("蟹粉豆腐", "Crab-roe tofu", "Silken tofu simmered with crab roe and ginger in a rich sauce.", "/uploads/real/bing-su-crabtofu-2.jpg", "Bing Images"),
      F("苏州糖粥", "Suzhou sweet congee", "Rice congee sweetened with red bean paste and osmanthus.", "/uploads/real/bing-su-congee-3.jpg", "Bing Images"),
      F("酒酿饼", "Jiuniang cake", "A small fermented-rice cake, lightly sweet and pan-fried.", "/uploads/real/bing-su-winecake-1-clean.jpg", "Bing Images"),
      F("苏式月饼", "Suzhou mooncake", "A flaky pastry mooncake with sweet or savoury filling.", "/uploads/real/bing-su-mooncake-1.jpg", "Bing Images"),
      F("碧螺春虾仁", "Biluochun shrimp", "River shrimp stir-fried with fragrant Biluochun tea leaves.", "/uploads/real/bing-su-shrimp-3.jpg", "Bing Images"),
    ],
    nantong: [
      F("狼山鸡", "Langshan chicken", "Tender free-range chicken from Langshan, often simply poached."),
      F("文蛤", "Nantong clams", "Sweet local clams, usually steamed or added to soup."),
      F("南通脆饼", "Nantong crisp cake", "Thin, crisp sesame biscuits with a light sweet finish."),
      F("南通跳面", "Nantong jumping noodles", "Springy noodles made by bouncing the dough, served in a savoury broth.", "/uploads/real/bing-nt-noodles-1.jpg", "Bing Images"),
      F("如皋董糖", "Rugao Dongtang candy", "A flaky, sweet peanut-and-sesame candy from Rugao.", "/uploads/real/bing-nt-dongtang-2.jpg", "Bing Images"),
      F("海门山羊肉", "Haimen goat", "Tender goat meat braised with soy, ginger and chilli.", "/uploads/real/bing-nt-goat-2.jpg", "Bing Images"),
      F("吕四海鲜", "Lüsi seafood", "Fresh fish, crab and shellfish from the Lüsi fishing port.", "/uploads/real/bing-nt-seafood-1.jpg", "Bing Images"),
      F("石港腐乳", "Shigang fermented tofu", "A creamy, salty fermented bean curd, often eaten with rice or congee.", "/uploads/real/bing-nt-tofu-2.jpg", "Bing Images"),
    ],
    lianyungang: [
      F("豆丹", "Dou Dan", "A local seasonal speciality made from green soyabean caterpillars, usually stir-fried."),
      F("板浦凉粉", "Banpu cold jelly", "Cool bean-starch jelly with garlic, vinegar and chilli."),
      F("海鲜", "Coastal seafood", "Fresh prawns, crab and shellfish from the Yellow Sea, best simply steamed."),
      F("花果山风鹅", "Huaguoshan wind-dried goose", "Cured goose air-dried until firm, then steamed or braised.", "/uploads/real/bing-lyg-goose-2.jpg", "Bing Images"),
      F("赣榆煎饼", "Ganyu pancake", "A thin grain pancake rolled around vegetables, egg or seafood.", "/uploads/real/bing-lyg-pancake-3.jpg", "Bing Images"),
      F("东海老淮猪", "Donghai Huai pork", "Slow-braised pork from a local black breed, rich and savoury.", "/uploads/real/bing-lyg-pork-2.jpg", "Bing Images"),
      F("灌南小龙虾", "Guannan crayfish", "Spicy garlic crayfish, a summer night-market favourite.", "/uploads/real/bing-lyg-crayfish-2.jpg", "Bing Images"),
      F("桃林烧鸡", "Taolin roast chicken", "A whole chicken braised and roasted with a fragrant spice rub.", "/uploads/real/bing-lyg-chicken-1.jpg", "Bing Images"),
    ],
    huaian: [
      F("软兜长鱼", "Braised eel", "Tender rice-field eel in a glossy soy sauce, a Huai'an classic."),
      F("平桥豆腐", "Pingqiao tofu", "Silky tofu in a delicate chicken broth with herbs."),
      F("盱眙小龙虾", "Xuyi crayfish", "Spicy garlic crayfish, a summer favourite from nearby Xuyi."),
      F("淮安茶馓", "Huai'an chasan", "Thin, crisp fried dough rings, eaten as a snack or with tea.", "/uploads/real/bing-ha-chasan-2.jpg", "Bing Images"),
      F("钦工肉圆", "Qingong meatballs", "Springy pork meatballs, often served in a clear soup.", "/uploads/real/bing-ha-meatball-1.jpg", "Bing Images"),
      F("淮安蒲菜", "Huai'an reed shoots", "Tender reed shoots stir-fried or served in a light broth.", "/uploads/real/bing-ha-reed-2-clean.jpg", "Bing Images"),
      F("淮饺", "Huai dumplings", "Small pork dumplings in a savoury soup, a Huai'an breakfast.", "/uploads/real/bing-ha-dumpling-1.jpg", "Bing Images"),
      F("高沟捆蹄", "Gaogou pork roll", "Pork and skin rolled tight, braised and sliced cold.", "/uploads/real/bing-ha-porkroll-1.jpg", "Bing Images"),
    ],
    yancheng: [
      F("藕粉圆", "Lotus-starch balls", "Chewy translucent balls with a sweet sesame or nut filling."),
      F("大纵湖螃蟹", "Dazong Lake crab", "Steamed freshwater crab with sweet roe, best in autumn."),
      F("阜宁大糕", "Funing cake", "Soft, sweet rice cake with a delicate nutty flavour."),
      F("东台鱼汤面", "Dongtai fish-soup noodles", "Noodles in a milky fish broth, a Yancheng breakfast classic.", "/uploads/real/bing-yc-fishnoodle-3.jpg", "Bing Images"),
      F("盐城鸡蛋饼", "Yancheng egg pancake", "A soft pancake folded around egg, scallion and sauce.", "/uploads/real/bing-yc-eggcake-2.jpg", "Bing Images"),
      F("伍佑醉螺", "Wuyou drunken snails", "River snails cured in rice wine and soy, served cold.", "/uploads/real/bing-yc-snail-1.jpg", "Bing Images"),
      F("滨海白首乌", "Binhai fleeceflower", "Sliced fleeceflower root, used in soups and health tonics.", "/uploads/real/bing-yc-fleece-1.jpg", "Bing Images"),
      F("射阳大米", "Sheyang rice", "Fragrant local rice from the coastal plains, served steamed.", "/uploads/real/bing-yc-rice-2.jpg", "Bing Images"),
    ],
    yangzhou: [
      F("扬州炒饭", "Yangzhou fried rice", "Light, fluffy rice with egg, shrimp, ham and spring onion."),
      F("蟹粉狮子头", "Crab lion's head", "A large, tender pork meatball enriched with crab roe, served in broth."),
      F("扬州早茶", "Yangzhou morning tea", "Steamed buns, dumplings and tea enjoyed slowly in the morning."),
      F("文思豆腐", "Wensi tofu", "Tofu cut into hair-thin shreds and served in a delicate clear soup.", "/uploads/real/bing-yz-wensi-2.jpg", "Bing Images"),
      F("扬州老鹅", "Yangzhou salted goose", "Salted goose braised with spices, served cold and sliced.", "/uploads/real/bing-yz-goose-2.jpg", "Bing Images"),
      F("三丁包", "Three-dice bun", "A steamed bun filled with diced pork, chicken and bamboo shoot.", "/uploads/real/bing-yz-bun-3.jpg", "Bing Images"),
      F("翡翠烧卖", "Jade siu mai", "Green vegetable-filled dumplings with a translucent wrapper.", "/uploads/real/bing-yz-siumai-1.jpg", "Bing Images"),
      F("千层油糕", "Layered oil cake", "A soft, flaky steamed cake brushed with lard and sugar.", "/uploads/real/bing-yz-cake-3.jpg", "Bing Images"),
    ],
    zhenjiang: [
      F("锅盖面", "Pot-cover noodles", "Noodles cooked under a wooden lid, served with a savoury broth."),
      F("肴肉", "Yao rou", "Pressed, chilled pork terrine with a delicate salt-cured flavour."),
      F("镇江香醋", "Zhenjiang vinegar", "Fragrant black vinegar used as a dip and seasoning across China."),
      F("蟹黄汤包", "Crab-roe soup dumpling", "A large steamed bun filled with pork, crab roe and hot soup.", "/uploads/real/bing-zj-crab-3.jpg", "Bing Images"),
      F("东乡羊肉", "Dongxiang lamb", "Tender lamb braised in a rich, savoury sauce.", "/uploads/real/bing-zj-lamb-2.jpg", "Bing Images"),
      F("扬中河豚", "Yangzhong pufferfish", "Pufferfish braised in soy and ginger, a local delicacy.", "/uploads/real/bing-zj-puffer-1.jpg", "Bing Images"),
      F("句容草莓", "Jurong strawberry", "Sweet, juicy strawberries from Jurong, best in spring.", "/uploads/real/bing-zj-strawberry-2.jpg", "Bing Images"),
      F("镇江糖醋蒜", "Zhenjiang sweet-sour garlic", "Pickled garlic bulbs in a sweet vinegar marinade.", "/uploads/real/bing-zj-garlic-1.jpg", "Bing Images"),
    ],
    "taizhou-js": [
      F("烫干丝", "Taizhou dried tofu", "Fine shreds of dried tofu dressed with sesame oil and soy."),
      F("鱼汤面", "Fish-soup noodles", "Noodles in a milky fish broth, a Taizhou breakfast staple."),
      F("靖江蟹黄汤包", "Jingjiang crab soup dumpling", "A large dumpling filled with crab roe and hot soup."),
      F("黄桥烧饼", "Huangqiao sesame cake", "A crisp, flaky sesame cake, sweet or savoury.", "/uploads/real/bing-tz-huangqiao-2.jpg", "Bing Images"),
      F("溱湖八鲜", "Qinhu eight delicacies", "A seasonal spread of fish, shrimp, crab and water vegetables from Qinhu Lake.", "/uploads/real/bing-tz-eight-1.jpg", "Bing Images"),
      F("兴化醉蟹", "Xinghua drunken crab", "Freshwater crab cured in rice wine and soy, served cold.", "/uploads/real/bing-tz-crab-1.jpg", "Bing Images"),
      F("靖江肉脯", "Jingjiang pork jerky", "Sweet-savoury dried pork slices, a local snack.", "/uploads/real/bing-tz-jerky-2.jpg", "Bing Images"),
    ],
    suqian: [
      F("车轮饼", "Wheel cake", "Round, crisp pastry with a sweet filling, shaped like a wheel."),
      F("泗阳膘鸡", "Siyang pork terrine", "A local pressed meat dish served cold or in soup."),
      F("洪泽湖螃蟹", "Hongze Lake crab", "Freshwater crab from Hongze Lake, steamed and eaten with ginger vinegar."),
      F("宿迁擀面皮", "Suqian cold noodles", "Chewy cold noodles with chilli oil, vinegar, cucumber and gluten.", "/uploads/real/bing-sq-noodle-1.jpg", "Bing Images"),
      F("新袁羊肉", "Xinyuan lamb", "Tender lamb simmered in a milky, peppery broth.", "/uploads/real/bing-sq-lamb-2.jpg", "Bing Images"),
      F("乾隆贡酥", "Qianlong tribute pastry", "A flaky sweet pastry with sesame and nut filling, a local gift snack.", "/uploads/real/bing-sq-pastry-2.jpg", "Bing Images"),
    ],
    tianjin: [
      F("狗不理包子", "Goubuli baozi", "Famous Tianjin pork buns with a juicy filling and pleated top."),
      F("煎饼果子", "Jianbing guozi", "A savoury breakfast crepe with egg, scallion and a crisp fried cracker."),
      F("耳朵眼炸糕", "Erduoyan fried cake", "Golden fried rice-flour cake with a sweet bean filling."),
      F("锅巴菜", "Guobacai", "Tianjin breakfast of chewy mung-bean sheets in a savoury sesame sauce.", "/uploads/real/bing-tj-guoba-2.jpg", "Bing Images"),
      F("天津老豆腐", "Tianjin tofu pudding", "Silky tofu with a thick savoury gravy, sesame paste and chilli.", "/uploads/real/bing-tj-tofu-2.jpg", "Bing Images"),
      F("天津麻花", "Tianjin mahua", "Twisted fried dough, crisp and lightly sweet, a classic snack.", "/uploads/real/bing-tj-mahua-3.jpg", "Bing Images"),
      F("天津茶汤", "Tianjin tea soup", "A warm millet-flour soup topped with sesame, nuts and sugar.", "/uploads/real/bing-tj-teasoup-2.jpg", "Bing Images"),
      F("天津捞面", "Tianjin noodles", "Noodles with a rich sauce and a spread of vegetable and meat toppings.", "/uploads/real/bing-tj-noodle-3.jpg", "Bing Images"),
    ],
    shijiazhuang: [
      F("驴肉火烧", "Donkey-meat sandwich", "Shredded braised donkey meat in a crisp flatbread."),
      F("缸炉烧饼", "Cylinder-oven sesame cake", "Crisp sesame bread baked against the wall of a cylindrical oven."),
      F("正定八大碗", "Zhengding eight bowls", "A banquet of eight braised meat and vegetable dishes from nearby Zhengding."),
      F("金凤扒鸡", "Jinfeng braised chicken", "A whole chicken slow-braised in a fragrant soy-spice broth.", "/uploads/real/bing-sjz-chicken-2.jpg", "Bing Images"),
      F("无极饸饹", "Wuji hele noodles", "Chewy buckwheat noodles served with a savoury sauce.", "/uploads/real/bing-sjz-hele-1.jpg", "Bing Images"),
      F("赵县雪花梨", "Zhaoxian snow pear", "Crisp, juicy pears from Zhaoxian, best in autumn.", "/uploads/real/bing-sjz-pear-3.jpg", "Bing Images"),
      F("藁城宫面", "Gaocheng palace noodles", "Very fine handmade noodles, served in a light broth.", "/uploads/real/bing-sjz-noodle-3.jpg", "Bing Images"),
    ],
    datong: [
      F("刀削面", "Knife-cut noodles", "Thick, chewy noodles shaved from a block of dough into boiling water."),
      F("羊杂", "Lamb offal soup", "A warming bowl of lamb offal, tofu and chilli."),
      F("黄糕", "Yellow rice cake", "Sticky steamed millet cake, often eaten with braised meat."),
      F("大同烧麦", "Datong shaomai", "Open-topped lamb dumplings, a Datong breakfast speciality.", "/uploads/real/bing-dt-shaomai-1.jpg", "Bing Images"),
      F("浑源凉粉", "Hunyuan cold jelly", "Cool bean-starch jelly with vinegar, chilli and garlic.", "/uploads/real/bing-dt-jelly-2.jpg", "Bing Images"),
      F("大同铜火锅", "Datong copper hotpot", "A charcoal copper pot layered with pork, tofu, vegetables and broth.", "/uploads/real/bing-dt-hotpot-3.jpg", "Bing Images"),
      F("广灵豆腐干", "Guangling dried tofu", "Firm, savoury tofu slices, eaten as a snack or stir-fried.", "/uploads/real/bing-dt-tofu-1.jpg", "Bing Images"),
    ],
    hohhot: [
      F("烧麦", "Shaomai", "Open-topped lamb dumplings, a Hohhot breakfast speciality."),
      F("手把肉", "Hand-held lamb", "Boiled lamb eaten with the hands, seasoned with salt and herbs."),
      F("奶茶", "Milk tea", "Savoury Mongolian milk tea with a pinch of salt, served hot."),
      F("烤全羊", "Roast whole lamb", "A whole lamb roasted over fire, served at celebrations.", "/uploads/real/bing-hh-lamb-3.jpg", "Bing Images"),
      F("蒙古奶酪", "Mongolian cheese", "Firm dried milk curds, eaten as a snack with tea.", "/uploads/real/bing-hh-cheese-2.jpg", "Bing Images"),
      F("莜面", "Youmian", "Oat-flour noodles rolled into tubes and served with hot broth or sauce.", "/uploads/real/bing-hh-youmian-3.jpg", "Bing Images"),
      F("焙子", "Hohhot baked bun", "A flaky layered wheat bun, eaten for breakfast with tea or soup.", "/uploads/real/bing-hh-bun-3.jpg", "Bing Images"),
    ],
    dalian: [
      F("海鲜焖子", "Seafood menzi", "Fried starch jelly topped with fresh seafood and sesame sauce."),
      F("铁板鱿鱼", "Grilled squid", "Tender squid grilled on a hot plate with chilli and cumin."),
      F("海胆饺子", "Sea-urchin dumplings", "Delicate dumplings filled with sweet sea urchin and pork."),
      F("咸鱼饼子", "Salted fish with corn pancakes", "Grilled salted fish served with crisp cornmeal pancakes.", "/uploads/real/bing-dl-fish-2.jpg", "Bing Images"),
      F("东北铁锅炖", "Northeast iron-pot stew", "A bubbling iron pot of fish, ribs, tofu and vegetables.", "/uploads/real/bing-dl-stew-2.jpg", "Bing Images"),
      F("大连樱桃", "Dalian cherries", "Sweet, dark cherries from Dalian, best in early summer.", "/uploads/real/bing-dl-cherry-2.jpg", "Bing Images"),
      F("海肠捞饭", "Sea-intestine rice", "Rice topped with stir-fried sea intestine, chives and egg.", "/uploads/real/bing-dl-intestine-3.jpg", "Bing Images"),
    ],
    changchun: [
      F("锅包肉", "Guo bao rou", "Crisp pork slices in a sweet-sour sauce, a Dongbei classic."),
      F("熏肉大饼", "Smoked-meat pancake", "Thin pancake rolled around smoked pork and spring onion."),
      F("长春蹄花丝", "Pig's-trotter shreds", "Cold shredded pork trotter with a springy, savoury texture."),
      F("鸡汤豆腐串", "Chicken-soup tofu skewers", "Tofu skin skewers simmered in a light chicken broth.", "/uploads/real/bing-cc-tofu-2.jpg", "Bing Images"),
      F("长春炒粉", "Changchun fried starch noodles", "Chewy starch noodles stir-fried with vegetables and chilli.", "/uploads/real/bing-cc-chaofen-1.jpg", "Bing Images"),
      F("东北乱炖", "Northeast mixed stew", "A hearty stew of pork, potato, corn, beans and vegetables.", "/uploads/real/bing-cc-stew-1.jpg", "Bing Images"),
    ],
    harbin: [
      F("红肠", "Harbin red sausage", "Smoky, garlicky sausage influenced by Russian charcuterie."),
      F("锅包肉", "Guo bao rou", "Crisp sweet-sour pork, Harbin's most famous dish."),
      F("大列巴", "Russian-style bread", "A large, dense sourdough loaf with a dark crust."),
      F("杀猪菜", "Suancai pork stew", "Pork, blood sausage and pickled cabbage simmered together.", "/uploads/real/bing-hrb-stew-1.jpg", "Bing Images"),
      F("马迭尔冰棍", "Madieer ice cream", "A creamy modern-style ice bar, a Harbin institution.", "/uploads/real/bing-hrb-icecream-1.jpg", "Bing Images"),
      F("烤冷面", "Grilled cold noodles", "A chewy noodle sheet grilled with egg, sausage and sauce.", "/uploads/real/bing-hrb-coldnoodle-1.jpg", "Bing Images"),
      F("哈尔滨啤酒", "Harbin beer", "China's oldest beer brand, a light lager best served cold.", "/uploads/real/bing-hrb-beer-2.jpg", "Bing Images"),
    ],
    huangshan: [
      F("臭鳜鱼", "Stinky mandarin fish", "Fermented mandarin fish with a pungent aroma and deep savoury flavour."),
      F("毛豆腐", "Hairy tofu", "Fermented tofu with a fuzzy white mould, pan-fried until crisp."),
      F("黄山烧饼", "Huangshan sesame cakes", "Small, crisp cakes filled with preserved vegetables and pork.")
    ],
    xiamen: [
      F("沙茶面", "Satay noodles", "Noodles in a rich peanut-and-seafood satay broth."),
      F("海蛎煎", "Oyster omelette", "Oysters, egg and sweet potato starch fried into a crisp omelette."),
      F("土笋冻", "Worm jelly", "A chilled jelly made from marine sandworms, served with soy and mustard.")
    ],
    jingdezhen: [
      F("冷粉", "Cold rice noodles", "Chilled rice noodles with chilli, pickles and a tangy sauce."),
      F("碱水粑", "Alkaline rice cake", "Sliced rice cake stir-fried with pork and vegetables."),
      F("瓷泥煨鸡", "Clay-baked chicken", "Chicken wrapped in lotus leaves and clay, then slow-baked.")
    ],
    qingdao: [
      F("辣炒蛤蜊", "Spicy clams", "Fresh clams stir-fried with chilli and garlic, a beer-garden staple."),
      F("鲅鱼水饺", "Spanish-mackerel dumplings", "Juicy dumplings filled with minced mackerel and chives."),
      F("排骨米饭", "Pork-rib rice", "Braised pork ribs served over rice with a savoury sauce.")
    ],
    luoyang: [
      F("洛阳水席", "Luoyang water banquet", "A sequence of soupy dishes served one after another, a Tang-era tradition."),
      F("牛肉汤", "Beef soup", "A rich beef-bone broth served with flatbread for breakfast."),
      F("牡丹饼", "Peony cake", "A flaky pastry inspired by Luoyang's peony flowers.")
    ],
    wuhan: [
      F("热干面", "Hot dry noodles", "Sesame-coated noodles with pickles and chilli, Wuhan's breakfast icon."),
      F("豆皮", "Doupi", "A crisp rice-and-egg wrapper filled with glutinous rice and pork."),
      F("鸭脖", "Duck neck", "Spicy braised duck neck, a popular beer snack.")
    ],
    zhangjiajie: [
      F("三下锅", "Sanduoguo", "A dry pot of pork, tofu and vegetables cooked with chilli."),
      F("腊肉", "Smoked pork", "Wood-smoked pork stir-fried with garlic shoots and chilli."),
      F("葛根粉", "Kudzu noodles", "Cool, slippery noodles made from kudzu starch, served with chilli oil.")
    ],
    guangzhou: [
      F("广式早茶", "Cantonese morning tea", "Dim sum with tea: har gow, siu mai, rice rolls and more.", "/uploads/real/bing-gz-morningtea-3.jpg", "Bing Images"),
      F("烧鹅", "Roast goose", "Cantonese roast goose with crisp skin and plum sauce."),
      F("肠粉", "Rice rolls", "Silky rice-flour rolls filled with shrimp, beef or vegetables.", "/uploads/real/bing-gz-ricerolls-1.jpg", "Bing Images"),
      F("虾饺", "Har gow", "Steamed shrimp dumplings with a translucent wrapper, a dim sum classic.", "/uploads/real/bing-gz-hargow-3.jpg", "Bing Images"),
      F("烧卖", "Siu mai", "Open-topped pork and shrimp dumplings, usually steamed in a bamboo basket.", "/uploads/real/bing-gz-siumai-2.jpg", "Bing Images"),
      F("叉烧包", "Char siu bao", "Soft steamed buns filled with sweet barbecue pork.", "/uploads/real/bing-gz-charsiu-3.jpg", "Bing Images"),
      F("凤爪", "Chicken feet", "Braised chicken feet with a soft, gelatinous texture and savoury sauce.", "/uploads/real/bing-gz-fengzhao-2.jpg", "Bing Images"),
      F("煲仔饭", "Claypot rice", "Rice cooked in a clay pot with toppings such as sausage, chicken or preserved meat.", "/uploads/real/bing-gz-claypot-3.jpg", "Bing Images"),
      F("云吞面", "Wonton noodles", "Thin egg noodles with pork-and-shrimp wontons in a light broth.", "/uploads/real/bing-gz-wonton-2.jpg", "Bing Images"),
      F("双皮奶", "Double-skin milk", "A silky steamed milk custard, often served chilled with red beans or fruit.", "/uploads/real/bing-gz-shuangpi-1.jpg", "Bing Images"),
      F("艇仔粥", "Sampan congee", "A smooth rice congee with fish, squid, peanuts, egg and spring onion.", "/uploads/real/bing-gz-congee-3.jpg", "Bing Images"),
    ],
    sanya: [
      F("文昌鸡", "Wenchang chicken", "Tender poached chicken served with ginger-scallion sauce."),
      F("和乐蟹", "Hele crab", "Steamed crab from Hainan's east coast, prized for its sweet roe."),
      F("清补凉", "Qingbuliang", "A cooling dessert soup of coconut milk, beans, fruit and ice.")
    ],
    chongqing: [
      F("重庆火锅", "Chongqing hotpot", "A fiery beef-tallow hotpot with numbing Sichuan pepper.", "/uploads/real/bing-cq-hotpot-2.jpg", "Bing Images"),
      F("重庆小面", "Chongqing noodles", "A simple but intense bowl of noodles with chilli oil and peanuts.", "/uploads/real/bing-cq-noodles-2.jpg", "Bing Images"),
      F("酸辣粉", "Hot-and-sour noodles", "Chewy sweet-potato noodles in a sour, spicy broth.", "/uploads/real/bing-cq-suanla-2.jpg", "Bing Images"),
      F("毛血旺", "Mao xue wang", "A fiery stew of duck blood, tripe, luncheon meat and vegetables in chilli oil.", "/uploads/real/bing-cq-maoxuewang-2.jpg", "Bing Images"),
      F("水煮鱼", "Boiled fish in chilli oil", "Sliced fish poached in a numbing, chilli-heavy broth.", "/uploads/real/bing-cq-shuizhuyu-3.jpg", "Bing Images"),
      F("辣子鸡", "Laziji", "Deep-fried chicken pieces buried in dried chillies and Sichuan pepper.", "/uploads/real/bing-cq-laziji-2.jpg", "Bing Images"),
      F("山城小汤圆", "Shancheng tangyuan", "Small glutinous-rice balls in a sweet sesame or wine soup.", "/uploads/real/bing-cq-tangyuan-3.jpg", "Bing Images"),
      F("陈麻花", "Chen mahua", "Crisp twisted dough sticks, a Ciqikou snack sold in sweet and savoury flavours.", "/uploads/real/bing-cq-mahua-1.jpg", "Bing Images"),
      F("烤脑花", "Grilled pig brain", "Pig brain grilled in foil with chilli, garlic and spring onion, a Chongqing street snack.", "/uploads/real/bing-cq-naohua-3.jpg", "Bing Images"),
      F("豆花饭", "Douhua rice", "Soft tofu with rice, chilli dip and pickles, a simple local lunch.", "/uploads/real/bing-cq-douhua-2.jpg", "Bing Images"),
      F("万州烤鱼", "Wanzhou grilled fish", "Whole fish grilled then simmered in a spicy, aromatic broth with vegetables.", "/uploads/real/bing-cq-kaoyu-2.jpg", "Bing Images"),
    ],
    guiyang: [
      F("酸汤鱼", "Sour-soup fish", "River fish simmered in a tangy tomato-and-fermented-chilli broth."),
      F("肠旺面", "Changwang noodles", "Noodles with pork intestine, blood curd and red chilli oil."),
      F("丝娃娃", "Siwawa", "Thin rice wrappers filled with shredded vegetables and a sour dip.")
    ],
    dali: [
      F("乳扇", "Rushan cheese", "Stretched cow's-milk cheese, grilled or fried and served with rose sugar."),
      F("酸辣鱼", "Dali sour-spicy fish", "Fresh lake fish in a tangy chilli and tomato sauce."),
      F("喜洲粑粑", "Xizhou baba", "A flaky flatbread from Xizhou, sweet or savoury.")
    ],
    lhasa: [
      F("藏面", "Tibetan noodles", "Thick wheat noodles in a light beef broth, a Lhasa breakfast."),
      F("酥油茶", "Butter tea", "Salty tea churned with yak butter, warming at high altitude."),
      F("牦牛肉", "Yak meat", "Lean, flavourful yak beef, often dried or stir-fried.")
    ],
    dunhuang: [
      F("驴肉黄面", "Donkey-meat yellow noodles", "Chewy noodles with sliced donkey meat and a savoury sauce."),
      F("杏皮水", "Apricot juice", "A sweet-sour chilled drink made from dried apricots."),
      F("羊肉粉汤", "Lamb noodle soup", "A warming lamb broth with noodles, eaten with flatbread.")
    ],
    xining: [
      F("手抓羊肉", "Hand-grabbed lamb", "Boiled lamb eaten with salt and garlic, a Qinghai staple."),
      F("尕面片", "Ga mianpian", "Small hand-pinched noodle pieces in a vegetable and lamb broth."),
      F("青海酸奶", "Qinghai yoghurt", "Thick, tangy set yoghurt, often served with a little sugar.")
    ],
    yinchuan: [
      F("手抓羊肉", "Hand-grabbed lamb", "Tender Ningxia lamb boiled simply and eaten with salt."),
      F("羊杂碎", "Lamb offal soup", "A hearty breakfast soup of lamb offal, chilli and coriander."),
      F("枸杞", "Goji berries", "Sweet red berries from Ningxia, eaten dried or in tea.")
    ],
    urumqi: [
      F("大盘鸡", "Big-plate chicken", "Chicken, potato and peppers in a spicy sauce, served with wide noodles."),
      F("烤羊肉串", "Lamb skewers", "Cumin-and-chilli lamb skewers grilled over charcoal."),
      F("手抓饭", "Polo rice", "Rice cooked with lamb, carrots and raisins, a Xinjiang classic.")
    ],
    shenzhen: [
      F("沙井蚝", "Shajing oysters", "Plump local oysters, grilled or steamed with garlic.", "/uploads/real/bing-sz-oyster-1.jpg", "Bing Images"),
      F("客家盆菜", "Hakka basin dish", "A layered feast of pork, chicken, seafood and vegetables in one pot.", "/uploads/real/bing-sz-basin-1.jpg", "Bing Images"),
      F("潮汕牛肉火锅", "Chaoshan beef hotpot", "Fresh beef cuts cooked briefly in a clear broth.", "/uploads/real/bing-sz-hotpot-2.jpg", "Bing Images"),
      F("客家酿豆腐", "Hakka stuffed tofu", "Tofu pockets filled with minced pork and steamed or braised.", "/uploads/real/bing-sz-tofu-3.jpg", "Bing Images"),
      F("梅菜扣肉", "Meicai pork", "Layered pork belly and preserved mustard greens, steamed until tender.", "/uploads/real/bing-sz-meicai-3.jpg", "Bing Images"),
      F("潮汕牛肉丸", "Chaoshan beef balls", "Springy beef meatballs, served in soup or with a dipping sauce.", "/uploads/real/bing-sz-beefball-1.jpg", "Bing Images"),
      F("潮汕砂锅粥", "Chaoshan claypot congee", "Rice porridge cooked in a clay pot with seafood, chicken or pork.", "/uploads/real/bing-sz-porridge-2.jpg", "Bing Images"),
      F("公明烧鹅", "Gongming roast goose", "Crisp-skinned Cantonese roast goose from Gongming, served with plum sauce.", "/uploads/real/bing-sz-gongming-2.jpg", "Bing Images"),
      F("光明乳鸽", "Guangming pigeon", "Small, tender roast pigeon, a Shenzhen local speciality.", "/uploads/real/bing-sz-pigeon-2.jpg", "Bing Images"),
      F("南澳海胆", "Nanao sea urchin", "Fresh sea urchin from Nan'ao, often steamed with egg or eaten raw.", "/uploads/real/bing-sz-urchin-1.jpg", "Bing Images"),
      F("龙岗黄酒鸡", "Longgang yellow-wine chicken", "Chicken simmered with ginger and sweet yellow rice wine, a Hakka comfort dish.", "/uploads/real/bing-sz-winechicken-1.jpg", "Bing Images"),
    ],
    lijiang: [
      F("腊排骨火锅", "Cured-rib hotpot", "Salted pork ribs simmered with vegetables in a rich broth."),
      F("纳西烤鱼", "Naxi grilled fish", "Whole fish grilled with herbs and chilli, a Naxi speciality."),
      F("鸡豆凉粉", "Chickpea jelly", "Cool chickpea-flour jelly with vinegar, chilli and herbs.")
    ],
    kunming: [
      F("过桥米线", "Crossing-the-bridge noodles", "Hot broth, rice noodles and raw ingredients assembled at the table."),
      F("汽锅鸡", "Steam-pot chicken", "Chicken steamed in a clay pot without added water, producing a clear broth."),
      F("鲜花饼", "Flower cake", "Flaky pastry filled with rose-petal jam, a Yunnan gift favourite.")
    ],
    changsha: [
      F("臭豆腐", "Stinky tofu", "Fermented tofu fried until crisp and served with chilli sauce."),
      F("剁椒鱼头", "Fish head with chopped chilli", "Steamed fish head covered in fiery Hunan chilli."),
      F("糖油粑粑", "Sugar-oil rice cakes", "Chewy fried rice cakes coated in caramel syrup.")
    ],
    quanzhou: [
      F("面线糊", "Mee sua soup", "Fine rice noodles in a thick seafood broth with oyster and pork."),
      F("土笋冻", "Worm jelly", "A chilled jelly made from marine worms, served with soy and mustard."),
      F("姜母鸭", "Ginger duck", "Duck braised with old ginger and sesame oil, a warming Fujian dish.")
    ],
    pingyao: [
      F("平遥牛肉", "Pingyao beef", "Salt-cured beef sliced thin, a local speciality since the Ming dynasty."),
      F("碗托", "Wantuo", "Cool buckwheat jelly cut into strips and dressed with vinegar and chilli."),
      F("栲栳栳", "Kaolaolao", "Steamed oat-flour rolls served with a tomato or meat sauce.")
    ],
    zhangye: [
      F("搓鱼面", "Cuoyu noodles", "Short, hand-rolled noodles served with a savoury sauce."),
      F("牛肉小饭", "Beef rice", "Small rice-like pasta pieces in a rich beef broth."),
      F("临泽小枣", "Linze dates", "Sweet dried jujubes from Linze, eaten as a snack or in tea.")
    ],
    fuzhou: [
      F("佛跳墙", "Buddha Jumps Over the Wall", "A rich banquet soup of abalone, sea cucumber, pork and herbs."),
      F("福州鱼丸", "Fuzhou fish balls", "Springy fish balls with a pork filling, served in soup."),
      F("锅边糊", "Guobian hu", "Rice-milk pancakes scraped into a seafood broth, a breakfast favourite.")
    ],
    ningbo: [
      F("宁波汤圆", "Ningbo tangyuan", "Glutinous rice balls filled with black sesame and sugar."),
      F("宁波年糕", "Ningbo rice cake", "Chewy rice cakes stir-fried with pork and greens."),
      F("海鲜", "Ningbo seafood", "Fresh crab, shrimp and clams from the East China Sea, simply cooked.")
    ],
    taiyuan: [
      F("刀削面", "Knife-cut noodles", "Chewy noodles shaved into boiling water, served with tomato or meat sauce."),
      F("过油肉", "Guoyou rou", "Sliced pork fried with wood-ear mushrooms and spring onion."),
      F("头脑", "Tounao", "A warming breakfast soup of mutton, yam, lotus root and yellow wine.")
    ],
    hefei: [
      F("庐州烤鸭", "Luzhou roast duck", "Hefei-style roast duck with crisp skin and a savoury glaze."),
      F("三河米饺", "Sanhe rice dumplings", "Crisp rice-flour dumplings filled with pork and shrimp."),
      F("小龙虾", "Crayfish", "Spicy garlic crayfish, a summer night-market favourite.")
    ],
    nanchang: [
      F("南昌拌粉", "Nanchang mixed rice noodles", "Rice noodles tossed with pickles, peanuts, chilli and soy."),
      F("瓦罐汤", "Clay-pot soup", "Slow-steamed soup in a small clay pot, often with pork and egg."),
      F("藜蒿炒腊肉", "Artemisia with cured pork", "Springy wild greens stir-fried with smoky cured pork.")
    ],
    gaoyou: [
      F("高邮咸鸭蛋", "Gaoyou salted duck eggs", "Rich salted eggs with a bright orange, oily yolk."),
      F("蒲包肉", "Pu-bao pork", "Pork wrapped in reed leaves and braised, a local delicacy."),
      F("高邮湖大闸蟹", "Gaoyou Lake crab", "Sweet freshwater crab from Gaoyou Lake, best steamed.")
    ],
    jiuzhaigou: [
      F("牦牛肉", "Yak beef", "Lean, robust yak meat, often dried or stir-fried with chilli."),
      F("青稞饼", "Highland barley cake", "A dense, nutty flatbread made from roasted barley flour."),
      F("酥油茶", "Butter tea", "Salty tea churned with yak butter, a Tibetan highland staple.")
    ],
    emeishan: [
      F("峨眉豆腐脑", "Emei tofu pudding", "Silky tofu pudding with chilli oil, peanuts and preserved vegetables."),
      F("叶儿粑", "Leaf-wrapped rice cakes", "Glutinous rice cakes wrapped in leaves, filled with pork or sweet bean."),
      F("雪魔芋", "Snow konjac", "Springy konjac cooked in a spicy Sichuan sauce.")
    ],
    wudangshan: [
      F("道家斋菜", "Taoist vegetarian dishes", "Temple-style vegetables, tofu and mushrooms cooked without meat or garlic."),
      F("郧阳三合汤", "Yunyang three-in-one soup", "A hearty broth with beef, dumplings and sweet-potato noodles."),
      F("房县黄酒", "Fangxian yellow wine", "A sweet, low-alcohol rice wine from nearby Fangxian.")
    ]
  };
  window.HELLO_CHINA_CITY_FOODS = M;
})();
