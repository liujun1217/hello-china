/* 你好中国 · Hello China — inline SVG scene illustrations.
   Small, dependency-free "travel poster" art used by the city and spot cards. */
(function () {
  "use strict";

  var P = {
    night: { skyA: "#0d1b2e", skyB: "#2b4c6f", glow: "#ffe1a1", far: "#2a4560", mid: "#1b3048", near: "#0c1726", water: "#123049", light: "#ffe9b8" },
    gold:  { skyA: "#f9e9cc", skyB: "#e7b97c", glow: "#fff6de", far: "#d8a86a", mid: "#b87b45", near: "#7c4a28", water: "#e8c58f", light: "#fff2d2" },
    jade:  { skyA: "#eaf4ec", skyB: "#b4d3c1", glow: "#fffdf0", far: "#7fae95", mid: "#528a71", near: "#2f5f4c", water: "#cfe6d8", light: "#f6fff5" },
    mist:  { skyA: "#f0f5f5", skyB: "#c3d5d8", glow: "#ffffff", far: "#a3bcc1", mid: "#75969e", near: "#4a6a72", water: "#b8d0d4", light: "#ffffff" },
    earth: { skyA: "#f0dfc4", skyB: "#d2a878", glow: "#fff0cc", far: "#b98a5c", mid: "#8d5f39", near: "#5e3b22", water: "#c9a273", light: "#ffeac2" },
    dawn:  { skyA: "#fbe0cf", skyB: "#e89b78", glow: "#fff4e0", far: "#d99a78", mid: "#b06f55", near: "#7a4636", water: "#e7b191", light: "#fff2dd" },
    dusk:  { skyA: "#2a2340", skyB: "#83506b", glow: "#ffd5a0", far: "#5c3f57", mid: "#3e2e45", near: "#241b2c", water: "#4c3450", light: "#ffd9a8" }
  };

  var uid = 0;

  function win(x, y, w, h, fill, op) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" opacity="' + op + '"/>';
  }

  function sky(p, n, glowY) {
    return '<rect width="400" height="260" fill="url(#' + n + 'sky)"/>' +
      '<circle cx="304" cy="' + (glowY || 66) + '" r="22" fill="' + p.glow + '" opacity=".85"/>' +
      '<circle cx="304" cy="' + (glowY || 66) + '" r="42" fill="' + p.glow + '" opacity=".08"/>';
  }

  var BODY = {};

  /* ---------------- city skyline (Shanghai) ---------------- */
  BODY.skyline = function (p, n) {
    var out = sky(p, n, 78);
    out += '<rect x="0" y="196" width="400" height="64" fill="url(#' + n + 'water)"/>';
    // far bank
    var far = [[0, 150, 30, 50], [28, 132, 24, 68], [50, 158, 34, 42], [84, 120, 20, 80],
      [104, 148, 26, 52], [130, 164, 30, 36], [160, 140, 22, 60], [182, 154, 34, 46],
      [216, 132, 26, 68], [242, 160, 38, 40], [280, 144, 24, 56], [304, 168, 40, 32],
      [344, 152, 26, 48], [370, 162, 30, 38]];
    far.forEach(function (b) {
      out += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="' + p.far + '" opacity=".55"/>';
    });
    // oriental pearl
    out += '<rect x="112" y="86" width="7" height="112" fill="#35546f"/>' +
      '<circle cx="115.5" cy="82" r="16" fill="#35546f"/>' +
      '<circle cx="115.5" cy="124" r="11" fill="#35546f"/>' +
      '<circle cx="115.5" cy="82" r="16" fill="none" stroke="' + p.glow + '" stroke-width="1.2" opacity=".55"/>' +
      '<circle cx="115.5" cy="82" r="4" fill="' + p.glow + '" opacity=".35"/>' +
      '<line x1="115.5" y1="52" x2="115.5" y2="66" stroke="#35546f" stroke-width="2"/>';
    // shanghai tower
    out += '<path d="M168 198 L176 74 L188 74 L202 198 Z" fill="' + p.mid + '"/>' +
      '<path d="M176 74 L188 74 L184 44 Z" fill="' + p.mid + '"/>' +
      '<path d="M174 120 L196 140 M172 150 L199 168" stroke="' + p.near + '" stroke-width="1.4" opacity=".5"/>';
    // near buildings
    out += '<rect x="0" y="168" width="46" height="34" fill="' + p.near + '"/>' +
      '<rect x="52" y="178" width="34" height="22" fill="' + p.near + '"/>' +
      '<rect x="216" y="170" width="52" height="30" fill="' + p.near + '"/>' +
      '<rect x="276" y="180" width="44" height="20" fill="' + p.near + '"/>' +
      '<rect x="330" y="172" width="70" height="28" fill="' + p.near + '"/>';
    for (var i = 0; i < 24; i++) {
      var x = 6 + (i % 8) * 49, y = 176 + Math.floor(i / 8) * 9;
      out += win(x, y, 4, 3, p.light, .5);
    }
    // reflections
    out += '<g opacity=".22">' +
      '<rect x="112" y="200" width="7" height="26" fill="' + p.glow + '"/>' +
      '<rect x="172" y="200" width="26" height="40" fill="' + p.glow + '"/>' +
      '<rect x="300" y="204" width="40" height="10" fill="' + p.glow + '"/>' +
      '<rect x="40" y="206" width="60" height="6" fill="' + p.glow + '"/>' +
      '<rect x="220" y="214" width="80" height="5" fill="' + p.glow + '"/>' +
      '</g>';
    return out;
  };

  /* ---------------- palace (Forbidden City) ---------------- */
  BODY.palace = function (p, n) {
    var out = sky(p, n, 60);
    out += '<path d="M0 178 Q70 150 150 172 T400 166 L400 260 L0 260 Z" fill="' + p.far + '" opacity=".45"/>';
    // side halls
    out += '<rect x="26" y="186" width="74" height="34" fill="#a8342a"/>' +
      '<path d="M18 186 L63 166 L108 186 Z" fill="' + p.mid + '"/>' +
      '<rect x="300" y="186" width="74" height="34" fill="#a8342a"/>' +
      '<path d="M292 186 L337 166 L382 186 Z" fill="' + p.mid + '"/>';
    // platform
    out += '<rect x="70" y="212" width="260" height="18" fill="#e8ddc8"/>' +
      '<rect x="70" y="212" width="260" height="4" fill="#fff6e2" opacity=".7"/>';
    // stairs
    out += '<path d="M176 230 L224 230 L240 260 L160 260 Z" fill="#ded1b8"/>' +
      '<path d="M186 230 L214 230 L222 244 L178 244 Z" fill="#cfc0a4" opacity=".6"/>';
    // hall body
    out += '<rect x="108" y="164" width="184" height="50" fill="#ad352a"/>' +
      '<rect x="108" y="164" width="184" height="6" fill="#7f2119" opacity=".6"/>';
    // doors
    for (var d = 0; d < 3; d++) {
      var dx = 136 + d * 54;
      out += '<rect x="' + dx + '" y="180" width="30" height="34" rx="2" fill="#5e1712" opacity=".85"/>' +
        '<line x1="' + (dx + 15) + '" y1="180" x2="' + (dx + 15) + '" y2="214" stroke="#d8a45c" stroke-width="1.2" opacity=".6"/>';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
        out += '<circle cx="' + (dx + 7 + c * 8) + '" cy="' + (187 + r * 8) + '" r="1.1" fill="#e8bb70" opacity=".8"/>';
      }
    }
    // roof (hip roof: straight ridge, sweeping eaves)
    out += '<path d="M128 112 L272 112 Q306 134 344 168 L56 168 Q94 134 128 112 Z" fill="#c9913f"/>' +
      '<path d="M128 112 L272 112 L278 118 L122 118 Z" fill="#e8bb70" opacity=".85"/>' +
      '<path d="M56 168 Q100 160 128 168 Q200 176 272 168 Q300 160 344 168" stroke="#a9762f" stroke-width="3" fill="none" opacity=".55"/>' +
      '<path d="M56 168 q-12 -2 -18 -10" stroke="#c9913f" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M344 168 q12 -2 18 -10" stroke="#c9913f" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M200 112 L200 96" stroke="#8a5a1f" stroke-width="3"/>' +
      '<circle cx="200" cy="94" r="3.5" fill="#e8bb70"/>' +
      '<path d="M150 140 Q200 150 250 140" stroke="#8a5a1f" stroke-width="1.2" fill="none" opacity=".22"/>';
    // lanterns
    out += '<g><line x1="86" y1="196" x2="86" y2="206" stroke="#5e1712" stroke-width="1.2"/>' +
      '<ellipse cx="86" cy="212" rx="8" ry="9" fill="#c0392b"/>' +
      '<line x1="314" y1="196" x2="314" y2="206" stroke="#5e1712" stroke-width="1.2"/>' +
      '<ellipse cx="314" cy="212" rx="8" ry="9" fill="#c0392b"/></g>';
    return out;
  };

  /* ---------------- great wall ---------------- */
  BODY.wall = function (p, n) {
    var out = sky(p, n, 62);
    out += '<path d="M0 150 Q70 96 150 128 T280 112 T400 138 L400 260 L0 260 Z" fill="' + p.far + '" opacity=".55"/>' +
      '<path d="M0 186 Q90 138 190 166 T400 150 L400 260 L0 260 Z" fill="' + p.mid + '" opacity=".75"/>' +
      '<path d="M0 226 Q110 190 220 206 T400 196 L400 260 L0 260 Z" fill="' + p.near + '"/>';
    // wall ribbon
    var path = "M-10 200 Q60 158 130 172 T250 142 T400 168";
    out += '<path d="' + path + '" stroke="#7c6a4e" stroke-width="24" fill="none" stroke-linecap="round" opacity=".9"/>' +
      '<path d="' + path + '" stroke="#d9c9a8" stroke-width="19" fill="none" stroke-linecap="round"/>' +
      '<path d="' + path + '" stroke="#efe4cd" stroke-width="13" fill="none" stroke-linecap="round" opacity=".55"/>';
    // crenellations
    [[10, 191], [48, 172], [88, 166], [128, 172], [168, 163], [208, 152], [248, 143], [288, 148], [328, 156], [368, 163]].forEach(function (c) {
      out += '<rect x="' + (c[0] - 4) + '" y="' + (c[1] - 14) + '" width="7" height="9" fill="#c9b793"/>';
    });
    // watchtower
    out += '<rect x="236" y="112" width="44" height="34" fill="#c9b793"/>' +
      '<rect x="236" y="112" width="44" height="5" fill="#e6d8ba"/>' +
      '<path d="M228 112 L258 96 L288 112 Z" fill="#8e7a58"/>' +
      '<rect x="248" y="124" width="9" height="12" fill="#5c4a31"/>' +
      '<rect x="265" y="124" width="9" height="12" fill="#5c4a31"/>';
    // trees
    for (var i = 0; i < 14; i++) {
      var x = 14 + i * 29, y = 232 + (i % 3) * 6;
      out += '<path d="M' + x + ' ' + y + ' l5 -14 l5 14 Z" fill="' + p.near + '" opacity=".9"/>';
    }
    return out;
  };

  /* ---------------- pagoda ---------------- */
  BODY.pagoda = function (p, n) {
    var out = sky(p, n, 58);
    out += '<path d="M0 206 Q90 168 180 196 T400 184 L400 260 L0 260 Z" fill="' + p.far + '" opacity=".55"/>' +
      '<path d="M0 236 Q120 206 240 224 T400 214 L400 260 L0 260 Z" fill="' + p.mid + '" opacity=".7"/>';
    // pagoda tiers
    var cx = 200, baseY = 224;
    for (var t = 0; t < 6; t++) {
      var w = 54 - t * 7, y = baseY - t * 26, roofW = w + 26;
      out += '<rect x="' + (cx - w / 2) + '" y="' + (y - 18) + '" width="' + w + '" height="18" fill="#c9a05e"/>' +
        '<path d="M' + (cx - roofW / 2) + ' ' + y + ' Q' + cx + ' ' + (y - 14) + ' ' + (cx + roofW / 2) + ' ' + y +
        ' L' + (cx + roofW / 2 - 6) + ' ' + (y + 4) + ' L' + (cx - roofW / 2 + 6) + ' ' + (y + 4) + ' Z" fill="#8f5b2c"/>' +
        '<path d="M' + (cx - roofW / 2 - 5) + ' ' + (y + 1) + ' q-6 -3 -8 -8" stroke="#8f5b2c" stroke-width="2" fill="none"/>' +
        '<path d="M' + (cx + roofW / 2 + 5) + ' ' + (y + 1) + ' q6 -3 8 -8" stroke="#8f5b2c" stroke-width="2" fill="none"/>' +
        '<rect x="' + (cx - 3) + '" y="' + (y - 18) + '" width="6" height="10" fill="#6d421c" opacity=".7"/>';
    }
    out += '<line x1="200" y1="' + (baseY - 6 * 26 + 4) + '" x2="200" y2="' + (baseY - 6 * 26 - 18) + '" stroke="#8f5b2c" stroke-width="3"/>' +
      '<circle cx="200" cy="' + (baseY - 6 * 26 - 20) + '" r="4" fill="#e2b268"/>';
    // trees
    out += '<path d="M46 240 q10 -34 24 0 Z" fill="' + p.near + '"/>' +
      '<path d="M330 238 q12 -40 26 0 Z" fill="' + p.near + '"/>' +
      '<path d="M362 242 q8 -24 18 0 Z" fill="' + p.near + '" opacity=".8"/>';
    // mist
    out += '<ellipse cx="200" cy="246" rx="190" ry="16" fill="#fff" opacity=".12"/>';
    return out;
  };

  /* ---------------- karst water ---------------- */
  BODY.water = function (p, n) {
    var out = sky(p, n, 72);
    // peaks
    function peak(x, y, w, h, fill, op) {
      return '<path d="M' + x + ' ' + y + ' Q' + (x + w * .18) + ' ' + (y - h * .75) + ' ' + (x + w * .42) + ' ' + (y - h) +
        ' Q' + (x + w * .62) + ' ' + (y - h * .55) + ' ' + (x + w) + ' ' + y + ' Z" fill="' + fill + '" opacity="' + op + '"/>';
    }
    out += peak(0, 182, 90, 96, p.far, .45) + peak(70, 182, 74, 72, p.far, .4) +
      peak(300, 182, 96, 84, p.far, .45) + peak(356, 182, 60, 58, p.far, .4);
    out += peak(20, 196, 110, 118, p.mid, .7) + peak(118, 196, 86, 88, p.mid, .6) +
      peak(250, 196, 120, 108, p.mid, .68);
    out += peak(150, 200, 90, 70, p.near, .85) + peak(330, 200, 90, 62, p.near, .8);
    // water
    out += '<rect x="0" y="190" width="400" height="70" fill="url(#' + n + 'water)"/>' +
      '<rect x="0" y="190" width="400" height="70" fill="#fff" opacity=".12"/>';
    // reflections
    out += '<g opacity=".18" fill="' + p.light + '">' +
      '<rect x="60" y="200" width="80" height="3"/><rect x="90" y="212" width="60" height="2"/>' +
      '<rect x="250" y="204" width="90" height="3"/><rect x="280" y="220" width="70" height="2"/>' +
      '<rect x="150" y="230" width="70" height="2"/></g>';
    // boat
    out += '<g><path d="M236 224 q34 12 66 0 l-8 10 q-25 8 -50 0 Z" fill="#6b4a2f"/>' +
      '<rect x="268" y="208" width="4" height="16" fill="#4a3120"/>' +
      '<circle cx="270" cy="204" r="4" fill="#3b2a1c"/>' +
      '<path d="M262 201 q8 -8 16 0" stroke="#3b2a1c" stroke-width="1.5" fill="none"/>' +
      '<line x1="274" y1="210" x2="300" y2="196" stroke="#4a3120" stroke-width="1.6"/>' +
      '<path d="M300 196 q6 -4 2 -10" stroke="#4a3120" stroke-width="1.2" fill="none"/></g>';
    // birds
    out += '<path d="M96 86 q5 -6 10 0 M106 86 q5 -6 10 0" stroke="' + p.near + '" stroke-width="1.6" fill="none" opacity=".6"/>';
    return out;
  };

  /* ---------------- panda ---------------- */
  BODY.panda = function (p, n) {
    var out = sky(p, n, 40);
    out += '<rect y="150" width="400" height="110" fill="' + p.mid + '" opacity=".55"/>' +
      '<rect y="200" width="400" height="60" fill="' + p.near + '" opacity=".55"/>';
    // bamboo
    for (var i = 0; i < 7; i++) {
      var x = 18 + i * 58, h = 150 + (i % 3) * 30;
      out += '<rect x="' + x + '" y="' + (250 - h) + '" width="7" height="' + h + '" rx="3" fill="#5f8f5a" opacity=".85"/>';
      for (var j = 1; j < 5; j++) {
        out += '<line x1="' + x + '" y1="' + (250 - h + j * h / 5) + '" x2="' + (x + 7) + '" y2="' + (250 - h + j * h / 5) + '" stroke="#3f6b3d" stroke-width="1.4"/>';
      }
      out += '<ellipse cx="' + (x + 12) + '" cy="' + (250 - h + 26) + '" rx="13" ry="4" fill="#6d9c63" transform="rotate(-24 ' + (x + 12) + ' ' + (250 - h + 26) + ')"/>' +
        '<ellipse cx="' + (x - 5) + '" cy="' + (250 - h + 52) + '" rx="11" ry="3.5" fill="#79a86e" transform="rotate(20 ' + (x - 5) + ' ' + (250 - h + 52) + ')"/>';
    }
    // panda
    out += '<g>' +
      '<circle cx="200" cy="150" r="58" fill="#f7f3ea"/>' +
      '<circle cx="158" cy="104" r="21" fill="#2b2a28"/>' +
      '<circle cx="242" cy="104" r="21" fill="#2b2a28"/>' +
      '<ellipse cx="176" cy="142" rx="15" ry="18" fill="#2b2a28"/>' +
      '<ellipse cx="224" cy="142" rx="15" ry="18" fill="#2b2a28"/>' +
      '<circle cx="178" cy="140" r="5.5" fill="#fff"/>' +
      '<circle cx="226" cy="140" r="5.5" fill="#fff"/>' +
      '<circle cx="179" cy="141" r="2.8" fill="#1c1b1a"/>' +
      '<circle cx="225" cy="141" r="2.8" fill="#1c1b1a"/>' +
      '<ellipse cx="200" cy="166" rx="7" ry="5" fill="#2b2a28"/>' +
      '<path d="M200 171 q-7 8 -14 4 M200 171 q7 8 14 4" stroke="#2b2a28" stroke-width="2" fill="none"/>' +
      '<circle cx="146" cy="164" r="6" fill="#f0b7a8" opacity=".55"/>' +
      '<circle cx="254" cy="164" r="6" fill="#f0b7a8" opacity=".55"/>' +
      '</g>';
    return out;
  };

  /* ---------------- classical garden ---------------- */
  BODY.garden = function (p, n) {
    var out = '<rect width="400" height="260" fill="#efe6d4"/>';
    // roof
    out += '<path d="M0 0 L400 0 L400 26 Q300 44 200 30 Q100 18 0 30 Z" fill="#5b5f5e"/>' +
      '<path d="M0 26 Q100 18 200 30 Q300 44 400 26" stroke="#3d4140" stroke-width="2" fill="none"/>';
    // wall
    out += '<rect x="0" y="26" width="400" height="234" fill="#f4ebda"/>';
    // moon gate
    out += '<circle cx="200" cy="146" r="86" fill="url(#' + n + 'sky)"/>' +
      '<circle cx="200" cy="146" r="86" fill="none" stroke="#d8c9ae" stroke-width="10"/>' +
      '<circle cx="200" cy="146" r="92" fill="none" stroke="#c9b795" stroke-width="2" opacity=".7"/>';
    // garden inside gate
    out += '<g clip-path="url(#clip' + n + ')" opacity=".95">' +
      '<path d="M120 210 Q150 170 180 206 T260 200 L280 220 L120 220 Z" fill="' + p.mid + '"/>' +
      '<path d="M230 214 q6 -38 14 0 Z" fill="' + p.near + '"/>' +
      '<circle cx="160" cy="196" r="10" fill="' + p.near + '" opacity=".7"/>' +
      '</g>' +
      '<defs><clipPath id="clip' + n + '"><circle cx="200" cy="146" r="86"/></clipPath></defs>';
    // lattice window right
    out += '<rect x="318" y="72" width="52" height="52" fill="#e4d6bd" stroke="#b7a481" stroke-width="2"/>';
    for (var i = 0; i < 4; i++) {
      out += '<line x1="318" y1="' + (82 + i * 12) + '" x2="370" y2="' + (82 + i * 12) + '" stroke="#b7a481" stroke-width="1.4"/>' +
        '<line x1="' + (326 + i * 12) + '" y1="72" x2="' + (326 + i * 12) + '" y2="124" stroke="#b7a481" stroke-width="1.4"/>';
    }
    // rockery left
    out += '<path d="M30 240 L44 176 L70 190 L82 150 L98 190 L120 182 L132 240 Z" fill="#8f9691"/>' +
      '<path d="M52 240 L64 196 L84 206 L94 182 L108 212 L118 240 Z" fill="#a7ada6" opacity=".8"/>';
    // path
    out += '<ellipse cx="200" cy="252" rx="120" ry="16" fill="#d9cdb6"/>' +
      '<path d="M140 252 q60 -10 120 0" stroke="#c4b597" stroke-width="2" fill="none"/>';
    return out;
  };

  /* ---------------- west lake ---------------- */
  BODY.lake = function (p, n) {
    var out = sky(p, n, 62);
    out += '<path d="M0 158 Q70 118 140 150 T280 142 T400 154 L400 262 L0 262 Z" fill="' + p.far + '" opacity=".45"/>';
    // pagoda on the hill
    var px = 92, py = 158;
    for (var t = 0; t < 4; t++) {
      var w = 24 - t * 4, y = py - t * 13;
      out += '<rect x="' + (px - w / 2) + '" y="' + (y - 9) + '" width="' + w + '" height="9" fill="#c9a05e"/>' +
        '<path d="M' + (px - w / 2 - 7) + " " + y + " Q" + px + " " + (y - 7) + " " + (px + w / 2 + 7) + " " + y +
        " L" + (px + w / 2 + 2) + " " + (y + 3) + " L" + (px - w / 2 - 2) + " " + (y + 3) + ' Z" fill="#8f5b2c"/>';
    }
    out += '<line x1="92" y1="' + (py - 52) + '" x2="92" y2="' + (py - 60) + '" stroke="#8f5b2c" stroke-width="2"/>';
    // water
    out += '<rect x="0" y="186" width="400" height="76" fill="url(#' + n + 'water)"/>' +
      '<rect x="0" y="186" width="400" height="76" fill="#fff" opacity=".14"/>';
    // causeway
    out += '<path d="M0 196 Q120 190 240 198 T400 194" stroke="#cdbb99" stroke-width="7" fill="none" opacity=".9"/>' +
      '<path d="M0 196 Q120 190 240 198 T400 194" stroke="#e9dcc2" stroke-width="2" fill="none" opacity=".8"/>';
    // arched bridge
    out += '<path d="M266 214 Q300 176 334 214" stroke="#cdbb99" stroke-width="9" fill="none"/>' +
      '<path d="M266 214 Q300 176 334 214" stroke="#e9dcc2" stroke-width="3" fill="none"/>' +
      '<path d="M270 210 Q300 182 330 210" stroke="#fff" stroke-width="1.2" fill="none" opacity=".4"/>' +
      '<path d="M276 208 L276 216 M288 196 L288 206 M300 190 L300 200 M312 196 L312 206 M324 208 L324 216" stroke="#a8906c" stroke-width="2"/>';
    // willow
    out += '<path d="M20 0 Q40 34 30 74 M20 0 Q56 26 58 66 M20 0 Q8 34 16 70" stroke="' + p.near + '" stroke-width="2.2" fill="none" opacity=".55"/>';
    for (var i = 0; i < 9; i++) {
      out += '<ellipse cx="' + (14 + i * 6) + '" cy="' + (44 + (i % 4) * 10) + '" rx="5" ry="2" fill="' + p.near + '" opacity=".45" transform="rotate(18 ' + (14 + i * 6) + ' ' + (44 + (i % 4) * 10) + ')"/>';
    }
    // lotus
    out += '<g opacity=".7"><ellipse cx="120" cy="238" rx="10" ry="4" fill="#5f8f6a"/><ellipse cx="152" cy="246" rx="8" ry="3" fill="#5f8f6a"/>' +
      '<circle cx="120" cy="232" r="3" fill="#e6a7b6"/><circle cx="152" cy="241" r="2.4" fill="#e6a7b6"/></g>';
    // reflection
    out += '<g opacity=".18" fill="' + p.light + '"><rect x="80" y="206" width="40" height="3"/><rect x="90" y="216" width="26" height="2"/>' +
      '<rect x="286" y="222" width="30" height="2"/></g>';
    return out;
  };

  /* ---------------- old lanes ---------------- */
  BODY.lanes = function (p, n) {
    var out = sky(p, n, 50);
    out += '<rect x="0" y="0" width="400" height="260" fill="' + p.mid + '" opacity=".25"/>';
    // sky strip
    out += '<path d="M150 0 L250 0 L236 86 L164 86 Z" fill="url(#' + n + 'sky)"/>';
    // left wall
    out += '<path d="M0 0 L150 0 L164 86 L170 214 L0 260 Z" fill="#d9c3a4"/>' +
      '<path d="M0 0 L150 0 L152 22 L0 34 Z" fill="#5b544c"/>' +
      '<path d="M0 34 L152 22" stroke="#3f3a34" stroke-width="2"/>';
    // right wall
    out += '<path d="M400 0 L250 0 L236 86 L230 214 L400 260 Z" fill="#cdb694"/>' +
      '<path d="M400 0 L250 0 L248 22 L400 34 Z" fill="#5b544c"/>' +
      '<path d="M400 34 L248 22" stroke="#3f3a34" stroke-width="2"/>';
    // doors/windows
    out += '<rect x="34" y="96" width="54" height="98" fill="#6b4a2f"/>' +
      '<rect x="40" y="102" width="42" height="40" fill="#a8342a" opacity=".55"/>' +
      '<rect x="312" y="96" width="54" height="98" fill="#6b4a2f"/>' +
      '<rect x="318" y="102" width="42" height="40" fill="#a8342a" opacity=".55"/>';
    // red lanterns
    [[110, 60], [140, 92], [288, 66], [262, 100]].forEach(function (l) {
      out += '<line x1="' + l[0] + '" y1="' + (l[1] - 18) + '" x2="' + l[0] + '" y2="' + l[1] + '" stroke="#4a3120" stroke-width="1.3"/>' +
        '<ellipse cx="' + l[0] + '" cy="' + (l[1] + 8) + '" rx="7" ry="9" fill="#c0392b"/>' +
        '<line x1="' + l[0] + '" y1="' + (l[1] + 17) + '" x2="' + l[0] + '" y2="' + (l[1] + 23) + '" stroke="#d8a45c" stroke-width="1.4"/>';
    });
    // ground
    out += '<path d="M0 260 L170 214 L230 214 L400 260 Z" fill="#a89478"/>' +
      '<path d="M170 214 L230 214 L226 224 L174 224 Z" fill="#bfae92" opacity=".7"/>';
    return out;
  };

  /* ---------------- terracotta warriors ---------------- */
  BODY.warriors = function (p, n) {
    var out = '<rect width="400" height="260" fill="url(#' + n + 'sky)"/>' +
      '<path d="M0 0 L400 0 L400 260 L0 260 Z" fill="' + p.near + '" opacity=".25"/>';
    // light shafts
    out += '<path d="M60 0 L110 0 L150 260 L80 260 Z" fill="#fff" opacity=".07"/>' +
      '<path d="M220 0 L260 0 L290 260 L236 260 Z" fill="#fff" opacity=".05"/>';
    // pit walls
    out += '<rect x="0" y="0" width="400" height="34" fill="' + p.mid + '" opacity=".5"/>' +
      '<rect x="0" y="226" width="400" height="34" fill="' + p.near + '" opacity=".55"/>';
    // rows of figures
    function figure(x, y, s, tone, op) {
      return '<g opacity="' + op + '" transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
        '<circle cx="0" cy="-30" r="7" fill="' + tone + '"/>' +
        '<path d="M-8 -32 Q0 -42 8 -32 L10 -29 L-10 -29 Z" fill="#6f4528"/>' +
        '<path d="M-9 0 L-7 -22 Q0 -26 7 -22 L9 0 Z" fill="' + tone + '"/>' +
        '<path d="M-8 -17 L8 -17" stroke="#6f4528" stroke-width="2" opacity=".55"/>' +
        '<path d="M-9 -18 L-14 -6 M9 -18 L14 -6" stroke="' + tone + '" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="-6" y="0" width="5" height="14" fill="' + tone + '"/>' +
        '<rect x="1" y="0" width="5" height="14" fill="' + tone + '"/>' +
        '</g>';
    }
    for (var row = 0; row < 3; row++) {
      var y = 150 + row * 30, s = 1.25 - row * .12, tone = row === 0 ? "#c08a5a" : row === 1 ? "#a97247" : "#8a5b38";
      for (var i = 0; i < 7; i++) {
        out += figure(34 + i * 56 + row * 8, y, s, tone, .95 - row * .12);
      }
    }
    // floor
    out += '<rect x="0" y="212" width="400" height="14" fill="' + p.mid + '" opacity=".45"/>';
    return out;
  };

  /* ---------------- rice terraces ---------------- */
  BODY.terraces = function (p, n) {
    var out = sky(p, n, 54);
    out += '<path d="M0 120 Q80 84 170 108 T400 96 L400 260 L0 260 Z" fill="' + p.far + '" opacity=".5"/>';
    // terrace bands
    for (var i = 0; i < 7; i++) {
      var y = 118 + i * 20, amp = 10 + i * 1.5;
      var d = "M-10 " + y + " Q80 " + (y - amp) + " 200 " + (y + 4) + " T410 " + (y - 2);
      out += '<path d="' + d + '" stroke="' + (i % 2 ? p.mid : p.near) + '" stroke-width="' + (16 - i * .8) + '" fill="none" opacity="' + (.72 - i * .03) + '"/>' +
        '<path d="' + d + '" stroke="' + p.light + '" stroke-width="1.6" fill="none" opacity=".35"/>';
    }
    // hut
    out += '<g><rect x="286" y="140" width="30" height="20" fill="#8a6a45"/>' +
      '<path d="M278 140 L301 124 L324 140 Z" fill="#5f4a30"/>' +
      '<rect x="296" y="148" width="8" height="12" fill="#3f3020"/></g>';
    // mist
    out += '<ellipse cx="90" cy="150" rx="110" ry="18" fill="#fff" opacity=".18"/>' +
      '<ellipse cx="330" cy="176" rx="90" ry="14" fill="#fff" opacity=".14"/>';
    return out;
  };

  function svg(kind, palette) {
    var p = P[palette] || P.dawn;
    var n = "s" + (++uid);
    var body = BODY[kind] ? BODY[kind](p, n) : BODY.skyline(p, n);
    return '<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="' + n + 'sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + p.skyA + '"/><stop offset="1" stop-color="' + p.skyB + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + n + 'water" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + p.skyB + '"/><stop offset="1" stop-color="' + p.near + '"/>' +
      '</linearGradient>' +
      '</defs>' + body + '</svg>';
  }

  window.HELLO_CHINA_ART = { svg: svg, palettes: P };
})();
