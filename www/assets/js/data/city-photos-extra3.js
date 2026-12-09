/* Correct Chengdu attraction photos: Pexels pandas + Wikimedia Kuanzhai/Wuhou. */
(function () {
  "use strict";
  var cities = (window.HELLO_CHINA_CITIES && window.HELLO_CHINA_CITIES.cities) || [];
  var city = cities.filter(function (c) { return c.id === "chengdu"; })[0];
  if (!city) return;
  var sets = {
    "panda-base": {
      photos: ["/uploads/real/chengdu-panda-1.jpg", "/uploads/real/chengdu-panda-2.jpg", "/uploads/real/chengdu-panda-3.jpg"],
      credit: "Pexels"
    },
    "kuanzhai-alley": {
      photos: ["/uploads/real/chengdu-kuanzhai-wm-1.jpg", "/uploads/real/chengdu-kuanzhai-wm-2.jpg", "/uploads/real/chengdu-kuanzhai-wm-3.jpg"],
      credit: "Wikimedia Commons (CC BY-SA)"
    },
    "wuhou-shrine": {
      photos: ["/uploads/real/chengdu-wuhou-wm-1.jpg", "/uploads/real/chengdu-wuhou-wm-2.jpg", "/uploads/real/chengdu-wuhou-3b.jpg"],
      credit: "Wikimedia Commons (CC BY-SA)"
    }
  };
  var spotMap = window.HELLO_CHINA_SPOT_GALLERIES || {};
  (city.attractions || []).forEach(function (a) {
    var set = sets[a.id];
    if (!set || spotMap["chengdu:" + a.id]) return;
    a.photos = set.photos.slice();
    a.photoCredit = set.credit;
  });
})();
