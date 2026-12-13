/* Real city/region photo galleries for the newly added hotspot destinations. */
(function () {
  "use strict";
  var map = window.HELLO_CHINA_CITY_PHOTOS;
  if (!map || !map.cities) return;
  var galleries = {
    lijiang: ["/uploads/real/new-lijiang-1.jpg", "/uploads/real/new-lijiang-2.jpg", "/uploads/real/new-lijiang-3.jpg"],
    kunming: ["/uploads/real/new-kunming-1.jpg", "/uploads/real/new-kunming-2.jpg", "/uploads/real/new-kunming-3.jpg"],
    changsha: ["/uploads/real/new-changsha-1.jpg", "/uploads/real/new-changsha-2.jpg", "/uploads/real/new-changsha-3.jpg"],
    quanzhou: ["/uploads/real/new-quanzhou-1.jpg", "/uploads/real/new-quanzhou-2.jpg", "/uploads/real/new-quanzhou-3.jpg"],
    pingyao: ["/uploads/real/new-pingyao-1.jpg", "/uploads/real/new-pingyao-2.jpg", "/uploads/real/new-pingyao-3.jpg"],
    zhangye: ["/uploads/real/new-zhangye-1.jpg", "/uploads/real/new-zhangye-2.jpg", "/uploads/real/new-zhangye-3.jpg"],
    fuzhou: ["/uploads/real/new-fuzhou-1.jpg", "/uploads/real/new-fuzhou-2.jpg", "/uploads/real/new-fuzhou-3.jpg"],
    ningbo: ["/uploads/real/new-ningbo-1.jpg", "/uploads/real/new-ningbo-2.jpg", "/uploads/real/new-ningbo-3.jpg"],
    taiyuan: ["/uploads/real/new-taiyuan-1.jpg", "/uploads/real/new-taiyuan-2.jpg", "/uploads/real/new-taiyuan-3.jpg"],
    hefei: ["/uploads/real/new-hefei-v2-1.jpg", "/uploads/real/new-hefei-v2-2.jpg", "/uploads/real/new-hefei-v2-3.jpg"],
    nanchang: ["/uploads/real/new-nanchang-1.jpg", "/uploads/real/new-nanchang-2.jpg", "/uploads/real/new-nanchang-3.jpg"],
    gaoyou: ["/uploads/real/new-gaoyou-1.jpg", "/uploads/real/new-gaoyou-2.jpg", "/uploads/real/new-gaoyou-3.jpg"],
    jiuzhaigou: ["/uploads/real/new-jiuzhaigou-1.jpg", "/uploads/real/new-jiuzhaigou-2.jpg", "/uploads/real/new-jiuzhaigou-3.jpg"],
    emeishan: ["/uploads/real/new-emeishan-1.jpg", "/uploads/real/new-emeishan-2.jpg", "/uploads/real/new-emeishan-3.jpg"],
    wudangshan: ["/uploads/real/new-wudangshan-1.jpg", "/uploads/real/new-wudangshan-2.jpg", "/uploads/real/new-wudangshan-3.jpg"]
  };
  var cities = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities) || [];
  var spotMap = window.HELLO_CHINA_SPOT_GALLERIES || {};
  Object.keys(galleries).forEach(function (id) {
    var photos = galleries[id];
    map.cities[id] = { photo: photos[0], credit: "Pexels" };
    var city = cities.filter(function (c) { return c.id === id; })[0];
    if (!city) return;
    city.heroPhoto = photos[0];
    city.heroPhotoCredit = "Pexels";
    (city.attractions || []).forEach(function (a) {
      if (spotMap[id + ":" + a.id]) return;
      a.photos = photos.slice();
      a.photoCredit = "Pexels";
    });
  });
})();
