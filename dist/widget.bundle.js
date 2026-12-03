/* Interactive Christmas Tree — StreamElements widget bundle. Built file; do not edit by hand. */
window.XTREE_ASSET_BASE = window.XTREE_ASSET_BASE || "https://cdn.jsdelivr.net/gh/ertyu456tfkul/christmas-tree-widget@main/";
(function(){var s=document.createElement('style');s.setAttribute('data-xtree','');s.textContent="/* Shared widget styles (used by preview and StreamElements build). Transparent by default. */\n.xt-root { position: relative; overflow: hidden; background: transparent; }\n.xt-canvas { position: absolute; inset: 0; pointer-events: none; }\n.xt-labels { position: absolute; inset: 0; pointer-events: none; }\n\n.xt-label {\n  position: absolute; white-space: nowrap; pointer-events: none;\n  font-weight: 700; letter-spacing: .04em; line-height: 1.15;\n  padding: .18em .62em .2em;\n  color: #fff6e0;\n  background: linear-gradient(180deg, rgba(40, 14, 10, .62), rgba(24, 8, 6, .62));\n  border: 1px solid rgba(232, 196, 120, .55);\n  border-radius: 999px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, .35), 0 0 12px rgba(255, 200, 120, .18);\n  text-shadow: 0 1px 2px rgba(0, 0, 0, .9), 0 0 1px rgba(0, 0, 0, .9);\n  opacity: 0;\n}\n.xt-label--raid { border-color: rgba(255, 220, 150, .9); font-size: 1.15em; }\n\n.xt-message {\n  position: absolute; text-align: center; pointer-events: none; opacity: 0;\n  font-family: 'Cinzel', 'Trajan Pro', Georgia, serif; font-weight: 700; line-height: 1.2;\n  color: #fff3d6; letter-spacing: .03em;\n  text-shadow: 0 0 18px rgba(255, 196, 110, .85), 0 2px 4px rgba(0, 0, 0, .85), 0 0 2px rgba(0, 0, 0, .9);\n}\n\n/* ---------- progress bar: red / green / cream / champagne gold ---------- */\n.xt-progress {\n  position: absolute; box-sizing: border-box; pointer-events: none;\n  font-family: 'Cinzel', 'Trajan Pro', Georgia, serif; color: #f6ead0;\n  padding: .7em 1.1em .65em;\n  background: linear-gradient(180deg, rgba(22, 52, 34, .86), rgba(12, 34, 22, .88));\n  border: 1px solid rgba(226, 190, 122, .75);\n  border-radius: 1.1em;\n  box-shadow: 0 6px 22px rgba(0, 0, 0, .35), inset 0 0 0 3px rgba(12, 34, 22, .9), inset 0 0 0 4px rgba(226, 190, 122, .28);\n}\n.xt-progress__title { text-align: center; font-weight: 700; letter-spacing: .18em; font-size: .95em; color: #ecd39a; margin-bottom: .55em; text-shadow: 0 1px 2px rgba(0,0,0,.6); }\n.xt-progress__track {\n  position: relative; height: .95em; border-radius: 999px;\n  background: linear-gradient(180deg, #f3e6c8, #e2d0a6);\n  box-shadow: inset 0 1px 3px rgba(60, 30, 10, .45);\n  overflow: visible;\n}\n.xt-progress__fill {\n  position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 999px; overflow: hidden;\n  background: repeating-linear-gradient(-45deg, #b3121d 0 .55em, #cf2a2f .55em 1.1em);\n  box-shadow: inset 0 -2px 3px rgba(80, 0, 0, .4), 0 0 8px rgba(255, 120, 90, .35);\n  transition: width 1.1s cubic-bezier(.22, .9, .3, 1);\n}\n.xt-progress__shine { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,.38), rgba(255,255,255,0) 55%); }\n.xt-progress__tick {\n  position: absolute; top: 50%; width: .9em; height: .9em; margin: -.45em 0 0 -.45em;\n  transform: rotate(45deg); border-radius: .15em;\n  background: #e8dcc0; border: 1px solid #b8955a; box-shadow: 0 1px 2px rgba(0,0,0,.4);\n}\n.xt-progress__tick[data-m=\"100\"] { margin-left: -.9em; }\n.xt-progress__tick.is-reached { background: linear-gradient(135deg, #fff1c4, #d9a944); border-color: #fff0c0; box-shadow: 0 0 8px rgba(255, 210, 120, .9); }\n.xt-progress__meta { display: flex; justify-content: space-between; align-items: baseline; margin-top: .5em; font-size: .9em; }\n.xt-progress__pct { font-weight: 700; color: #fff; font-size: 1.15em; }\n.xt-progress__sub { letter-spacing: .12em; color: #d8c79c; font-size: .82em; }\n.xt-progress__pts { color: #ecd39a; font-variant-numeric: tabular-nums; }\n\n/* StreamElements wrapper styles (core widget styles are prepended by the build). */\nhtml, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: transparent !important; }\n.xt-stage { position: absolute; inset: 0; }\n.xt-admin {\n  position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 10;\n  font: 14px/1.4 system-ui, sans-serif; color: #fff7e6;\n  background: rgba(20, 28, 24, .92); border: 1px solid #d9b56a; border-radius: 10px; padding: 10px 12px;\n}\n.xt-admin[hidden] { display: none; }\n.xt-admin__head { font-weight: 700; color: #ecd39a; margin-bottom: 4px; }\n.xt-admin__head small { font-weight: 400; color: #b9c2bb; }\n.xt-admin input { width: 100%; margin-top: 8px; font: 12px monospace; padding: 6px; border-radius: 6px; border: 1px solid #555; background: #0c110e; color: #fff; }\n";document.head.appendChild(s);})();

/* ---- src/core/util.js ---- */
/* Shared helpers. Everything lives on window.XTree (no build step needed). */
(function (NS) {
  'use strict';
  const U = {};
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smooth = (t) => { t = U.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  U.easeOutCubic = (t) => 1 - Math.pow(1 - U.clamp(t, 0, 1), 3);
  U.easeOutBack = (t, s = 1.25) => { t = U.clamp(t, 0, 1) - 1; return t * t * ((s + 1) * t + s) + 1; };
  U.easeInOut = (t) => { t = U.clamp(t, 0, 1); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  /* deterministic 0..1 hash (FNV-1a) */
  U.hash = function () {
    let h = 2166136261 >>> 0;
    const s = Array.prototype.join.call(arguments, '|');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15;
    return (h >>> 0) / 4294967295;
  };

  /* piecewise-linear curve [[x,y],...] */
  U.curve = function (pts, x) {
    if (!pts || !pts.length) return 0;
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (x <= pts[i][0]) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        return y0 + (y1 - y0) * ((x - x0) / (x1 - x0 || 1));
      }
    }
    return pts[pts.length - 1][1];
  };

  U.deepMerge = function merge(base, over) {
    if (over === undefined) return base;
    if (Array.isArray(base) || Array.isArray(over) || typeof base !== 'object' || base === null ||
        typeof over !== 'object' || over === null) return over;
    const out = Object.assign({}, base);
    for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  };
  U.clone = (o) => JSON.parse(JSON.stringify(o));

  /* Usernames: strip control chars, keep printable unicode, clamp length.
     Labels are always inserted with textContent, never innerHTML. */
  U.sanitizeName = function (s, max = 25) {
    if (s === null || s === undefined) return '';
    s = String(s).replace(/[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁠-⁯]/g, '').trim();
    if (s.length > max) s = s.slice(0, max - 1) + '…';
    return s;
  };

  U.now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  NS.U = U;
})(window.XTree = window.XTree || {});


/* ---- src/configuration/config.bundle.js ---- */
/* AUTO-GENERATED by tools/build_config.py - edit config/*.json instead */
(window.XTree = window.XTree || {}).CONFIG = {"assets":{"version":1,"note":"Editable asset manifest. Replace any PNG with the same filename (or edit 'file') to swap artwork. contentBox = opaque pixel bounds [x0,y0,x1,y1]; attachment = normalized hook/anchor point inside the image.","assets":[{"id":"basic_candy_stripe","file":"assets/ornaments/basic/basic_candy_stripe.png","category":"ornament-basic","subtype":null,"width":353,"height":462,"contentBox":[7,6,345,455],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5085,0.013],"rotationLimits":[-7,7],"layer":6},{"id":"basic_gold_plain","file":"assets/ornaments/basic/basic_gold_plain.png","category":"ornament-basic","subtype":null,"width":353,"height":466,"contentBox":[7,6,345,458],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5,0.0129],"rotationLimits":[-7,7],"layer":6},{"id":"basic_green_star","file":"assets/ornaments/basic/basic_green_star.png","category":"ornament-basic","subtype":null,"width":355,"height":465,"contentBox":[7,7,347,457],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5056,0.0151],"rotationLimits":[-7,7],"layer":6},{"id":"basic_green_tree","file":"assets/ornaments/basic/basic_green_tree.png","category":"ornament-basic","subtype":null,"width":354,"height":466,"contentBox":[6,7,347,458],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5155,0.015],"rotationLimits":[-7,7],"layer":6},{"id":"basic_red_holly","file":"assets/ornaments/basic/basic_red_holly.png","category":"ornament-basic","subtype":null,"width":358,"height":465,"contentBox":[6,7,350,457],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5084,0.0151],"rotationLimits":[-7,7],"layer":6},{"id":"basic_red_snowflake","file":"assets/ornaments/basic/basic_red_snowflake.png","category":"ornament-basic","subtype":null,"width":348,"height":465,"contentBox":[6,6,341,457],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5187,0.0129],"rotationLimits":[-7,7],"layer":6},{"id":"basic_reindeer","file":"assets/ornaments/basic/basic_reindeer.png","category":"ornament-basic","subtype":null,"width":361,"height":464,"contentBox":[7,6,353,456],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5083,0.0129],"rotationLimits":[-7,7],"layer":6},{"id":"basic_santa","file":"assets/ornaments/basic/basic_santa.png","category":"ornament-basic","subtype":null,"width":355,"height":465,"contentBox":[7,6,347,457],"defaultScale":1.0,"minScale":0.8,"maxScale":1.15,"attachment":[0.5,0.0129],"rotationLimits":[-7,7],"layer":6},{"id":"premium_gold_holly_bow","file":"assets/ornaments/premium/premium_gold_holly_bow.png","category":"ornament-premium","subtype":null,"width":369,"height":514,"contentBox":[7,17,361,488],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.5108,0.0331],"rotationLimits":[-6,6],"layer":8},{"id":"premium_gold_ribbed_bow","file":"assets/ornaments/premium/premium_gold_ribbed_bow.png","category":"ornament-premium","subtype":null,"width":369,"height":498,"contentBox":[6,7,361,471],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.5081,0.0141],"rotationLimits":[-6,6],"layer":8},{"id":"premium_pearl_star_bow","file":"assets/ornaments/premium/premium_pearl_star_bow.png","category":"ornament-premium","subtype":null,"width":370,"height":515,"contentBox":[7,14,362,486],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.4973,0.0272],"rotationLimits":[-6,6],"layer":8},{"id":"premium_red_gold_swirl_bow","file":"assets/ornaments/premium/premium_red_gold_swirl_bow.png","category":"ornament-premium","subtype":null,"width":362,"height":520,"contentBox":[7,19,354,492],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.4931,0.0365],"rotationLimits":[-6,6],"layer":8},{"id":"premium_red_snowflake_bow","file":"assets/ornaments/premium/premium_red_snowflake_bow.png","category":"ornament-premium","subtype":null,"width":360,"height":500,"contentBox":[7,7,352,478],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.5069,0.014],"rotationLimits":[-6,6],"layer":8},{"id":"premium_velvet_lattice_bow","file":"assets/ornaments/premium/premium_velvet_lattice_bow.png","category":"ornament-premium","subtype":null,"width":366,"height":500,"contentBox":[7,7,359,476],"defaultScale":1.05,"minScale":0.85,"maxScale":1.2,"attachment":[0.5055,0.014],"rotationLimits":[-6,6],"layer":8},{"id":"luxury_emerald_reindeer","file":"assets/ornaments/luxury/luxury_emerald_reindeer.png","category":"ornament-luxury","subtype":null,"width":371,"height":513,"contentBox":[6,17,363,495],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.4987,0.0331],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_glass_cottage","file":"assets/ornaments/luxury/luxury_glass_cottage.png","category":"ornament-luxury","subtype":null,"width":361,"height":490,"contentBox":[7,7,353,474],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5291,0.0143],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_gold_filigree","file":"assets/ornaments/luxury/luxury_gold_filigree.png","category":"ornament-luxury","subtype":null,"width":343,"height":486,"contentBox":[7,7,335,469],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5146,0.0144],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_gold_ruby_filigree","file":"assets/ornaments/luxury/luxury_gold_ruby_filigree.png","category":"ornament-luxury","subtype":null,"width":371,"height":504,"contentBox":[7,14,362,484],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5472,0.0278],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_pearl_bells","file":"assets/ornaments/luxury/luxury_pearl_bells.png","category":"ornament-luxury","subtype":null,"width":365,"height":492,"contentBox":[7,9,357,477],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5205,0.0183],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_red_gold_stripe","file":"assets/ornaments/luxury/luxury_red_gold_stripe.png","category":"ornament-luxury","subtype":null,"width":361,"height":492,"contentBox":[7,7,353,473],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5139,0.0142],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_ruby_holly_snowflake","file":"assets/ornaments/luxury/luxury_ruby_holly_snowflake.png","category":"ornament-luxury","subtype":null,"width":445,"height":544,"contentBox":[7,7,437,521],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5438,0.0129],"rotationLimits":[-5,5],"layer":8},{"id":"luxury_ruby_lattice","file":"assets/ornaments/luxury/luxury_ruby_lattice.png","category":"ornament-luxury","subtype":null,"width":355,"height":483,"contentBox":[7,6,346,466],"defaultScale":1.1,"minScale":0.9,"maxScale":1.25,"attachment":[0.5451,0.0124],"rotationLimits":[-5,5],"layer":8},{"id":"candy_cane_green_gingerbread","file":"assets/candies/candy_cane_green_gingerbread.png","category":"candy","subtype":"cane","width":345,"height":445,"contentBox":[7,7,337,438],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.687,0.0157],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cane_green_holly","file":"assets/candies/candy_cane_green_holly.png","category":"candy","subtype":"cane","width":372,"height":448,"contentBox":[7,7,364,440],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.707,0.0156],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cane_red_bells","file":"assets/candies/candy_cane_red_bells.png","category":"candy","subtype":"cane","width":332,"height":454,"contentBox":[7,6,324,446],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.6732,0.0132],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cane_red_snowman","file":"assets/candies/candy_cane_red_snowman.png","category":"candy","subtype":"cane","width":347,"height":452,"contentBox":[6,7,339,445],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.6916,0.0155],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cookie_snowman","file":"assets/candies/candy_cookie_snowman.png","category":"candy","subtype":"cookie","width":246,"height":367,"contentBox":[7,7,238,360],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5346,0.0191],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cookie_star","file":"assets/candies/candy_cookie_star.png","category":"candy","subtype":"cookie","width":228,"height":361,"contentBox":[6,7,221,353],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5197,0.0194],"rotationLimits":[-10,10],"layer":9},{"id":"candy_cookie_tree","file":"assets/candies/candy_cookie_tree.png","category":"candy","subtype":"cookie","width":246,"height":374,"contentBox":[7,7,238,367],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5122,0.0187],"rotationLimits":[-10,10],"layer":9},{"id":"candy_lolly_green_swirl","file":"assets/candies/candy_lolly_green_swirl.png","category":"candy","subtype":"lolly","width":222,"height":358,"contentBox":[7,7,214,351],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5,0.0196],"rotationLimits":[-10,10],"layer":9},{"id":"candy_lolly_heart","file":"assets/candies/candy_lolly_heart.png","category":"candy","subtype":"lolly","width":237,"height":344,"contentBox":[7,7,229,337],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.3059,0.0203],"rotationLimits":[-10,10],"layer":9},{"id":"candy_lolly_red_swirl","file":"assets/candies/candy_lolly_red_swirl.png","category":"candy","subtype":"lolly","width":227,"height":362,"contentBox":[7,7,219,354],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5198,0.0193],"rotationLimits":[-10,10],"layer":9},{"id":"candy_wrapped_gold_peppermint","file":"assets/candies/candy_wrapped_gold_peppermint.png","category":"candy","subtype":"wrapped","width":267,"height":166,"contentBox":[7,7,259,158],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5,0.0422],"rotationLimits":[-10,10],"layer":9},{"id":"candy_wrapped_green_peppermint","file":"assets/candies/candy_wrapped_green_peppermint.png","category":"candy","subtype":"wrapped","width":278,"height":160,"contentBox":[7,7,270,153],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.4874,0.0437],"rotationLimits":[-10,10],"layer":9},{"id":"candy_wrapped_green_swirl","file":"assets/candies/candy_wrapped_green_swirl.png","category":"candy","subtype":"wrapped","width":263,"height":167,"contentBox":[6,7,256,160],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.5038,0.0419],"rotationLimits":[-10,10],"layer":9},{"id":"candy_wrapped_red_peppermint","file":"assets/candies/candy_wrapped_red_peppermint.png","category":"candy","subtype":"wrapped","width":289,"height":166,"contentBox":[7,7,282,158],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.4896,0.0422],"rotationLimits":[-10,10],"layer":9},{"id":"candy_wrapped_red_swirl","file":"assets/candies/candy_wrapped_red_swirl.png","category":"candy","subtype":"wrapped","width":269,"height":170,"contentBox":[7,7,261,163],"defaultScale":1.0,"minScale":0.8,"maxScale":1.2,"attachment":[0.4944,0.0412],"rotationLimits":[-10,10],"layer":9},{"id":"gift_blue_silver","file":"assets/gifts/gift_blue_silver.png","category":"gift","subtype":null,"width":968,"height":1073,"contentBox":[4,5,963,1067],"defaultScale":1.0,"minScale":0.55,"maxScale":1.15,"attachment":[0.7231,0.0047],"rotationLimits":[0,0],"layer":3},{"id":"gift_green_red","file":"assets/gifts/gift_green_red.png","category":"gift","subtype":null,"width":1016,"height":1074,"contentBox":[5,5,1011,1068],"defaultScale":1.0,"minScale":0.55,"maxScale":1.15,"attachment":[0.7175,0.0047],"rotationLimits":[0,0],"layer":3},{"id":"gift_purple_gold","file":"assets/gifts/gift_purple_gold.png","category":"gift","subtype":null,"width":793,"height":871,"contentBox":[5,5,787,866],"defaultScale":1.0,"minScale":0.55,"maxScale":1.15,"attachment":[0.7327,0.0057],"rotationLimits":[0,0],"layer":3},{"id":"gift_red_bells","file":"assets/gifts/gift_red_bells.png","category":"gift","subtype":null,"width":1098,"height":1116,"contentBox":[5,5,1092,1110],"defaultScale":1.0,"minScale":0.55,"maxScale":1.15,"attachment":[0.3434,0.0045],"rotationLimits":[0,0],"layer":3},{"id":"gift_red_gold","file":"assets/gifts/gift_red_gold.png","category":"gift","subtype":null,"width":987,"height":1053,"contentBox":[4,5,981,1047],"defaultScale":1.0,"minScale":0.55,"maxScale":1.15,"attachment":[0.7584,0.0047],"rotationLimits":[0,0],"layer":3},{"id":"star_level-1","file":"assets/stars/level-1/star_level-1.png","category":"star","subtype":"level-1","width":382,"height":359,"contentBox":[7,7,374,351],"defaultScale":1.0,"minScale":0.6,"maxScale":1.6,"attachment":[0.5,0.5],"rotationLimits":[0,0],"layer":10},{"id":"star_level-2","file":"assets/stars/level-2/star_level-2.png","category":"star","subtype":"level-2","width":371,"height":354,"contentBox":[7,7,363,347],"defaultScale":1.0,"minScale":0.6,"maxScale":1.6,"attachment":[0.5,0.5],"rotationLimits":[0,0],"layer":10},{"id":"star_level-3","file":"assets/stars/level-3/star_level-3.png","category":"star","subtype":"level-3","width":401,"height":389,"contentBox":[7,7,394,381],"defaultScale":1.0,"minScale":0.6,"maxScale":1.6,"attachment":[0.5,0.5],"rotationLimits":[0,0],"layer":10},{"id":"star_level-4","file":"assets/stars/level-4/star_level-4.png","category":"star","subtype":"level-4","width":434,"height":398,"contentBox":[7,7,426,391],"defaultScale":1.0,"minScale":0.6,"maxScale":1.6,"attachment":[0.5,0.5],"rotationLimits":[0,0],"layer":10},{"id":"star_level-5","file":"assets/stars/level-5/star_level-5.png","category":"star","subtype":"level-5","width":489,"height":598,"contentBox":[6,7,481,591],"defaultScale":1.0,"minScale":0.6,"maxScale":1.6,"attachment":[0.5,0.5],"rotationLimits":[0,0],"layer":10},{"id":"tree","file":"assets/tree/tree.png","category":"tree","subtype":null,"width":1254,"height":1254,"contentBox":[136,10,1121,1243],"defaultScale":1.0,"minScale":1.0,"maxScale":1.0,"attachment":[0.5,1.0],"rotationLimits":[0,0],"layer":4}]},"ornaments":{"version":1,"note":"Normalized to the tree image (x/width, y/height). (x,y) is the branch attachment point; the ornament hangs below it. 'size' is visual height as a fraction of tree image height. Slots are listed in fill order (balanced farthest-point ordering).","baseOrnamentHeight":1.0,"maxOrnaments":27,"stringLength":0.006,"slots":[{"x":0.5207,"y":0.5399,"size":0.0616,"tier":"middle","rotation":-0.89,"id":"o01"},{"x":0.4729,"y":0.1284,"size":0.0509,"tier":"upper","rotation":-1.34,"id":"o02"},{"x":0.2002,"y":0.7935,"size":0.0681,"tier":"lower","rotation":2.09,"id":"o03"},{"x":0.4585,"y":0.8365,"size":0.0693,"tier":"lower","rotation":2.31,"id":"o04"},{"x":0.3581,"y":0.3724,"size":0.0573,"tier":"middle","rotation":3.47,"id":"o05"},{"x":0.5925,"y":0.2863,"size":0.055,"tier":"upper","rotation":0.07,"id":"o06"},{"x":0.3246,"y":0.5494,"size":0.0618,"tier":"middle","rotation":0.92,"id":"o07"},{"x":0.6595,"y":0.4681,"size":0.0597,"tier":"middle","rotation":3.13,"id":"o08"},{"x":0.3293,"y":0.8365,"size":0.0693,"tier":"lower","rotation":-2.11,"id":"o09"},{"x":0.3868,"y":0.6547,"size":0.0646,"tier":"middle","rotation":2.73,"id":"o10"},{"x":0.2815,"y":0.6547,"size":0.0646,"tier":"middle","rotation":-0.66,"id":"o11"},{"x":0.693,"y":0.5638,"size":0.0622,"tier":"middle","rotation":3.4,"id":"o12"},{"x":0.4394,"y":0.4298,"size":0.0587,"tier":"middle","rotation":-1.08,"id":"o13"},{"x":0.6116,"y":0.7695,"size":0.0675,"tier":"lower","rotation":0.31,"id":"o14"},{"x":0.4298,"y":0.2145,"size":0.0532,"tier":"upper","rotation":-2.45,"id":"o15"},{"x":0.7169,"y":0.76,"size":0.0673,"tier":"lower","rotation":3.47,"id":"o16"},{"x":0.2002,"y":0.6978,"size":0.0657,"tier":"lower","rotation":-3.81,"id":"o17"},{"x":0.7408,"y":0.6595,"size":0.0647,"tier":"lower","rotation":2.12,"id":"o18"},{"x":0.2815,"y":0.7456,"size":0.0669,"tier":"lower","rotation":-2.88,"id":"o19"},{"x":0.3437,"y":0.4633,"size":0.0596,"tier":"middle","rotation":3.29,"id":"o20"},{"x":0.5542,"y":0.6499,"size":0.0644,"tier":"middle","rotation":3.67,"id":"o21"},{"x":0.5112,"y":0.2432,"size":0.0539,"tier":"upper","rotation":-3.87,"id":"o22"},{"x":0.4442,"y":0.3437,"size":0.0565,"tier":"middle","rotation":0.4,"id":"o23"},{"x":0.4729,"y":0.6116,"size":0.0634,"tier":"middle","rotation":-3.69,"id":"o24"},{"x":0.5303,"y":0.3341,"size":0.0563,"tier":"upper","rotation":1.97,"id":"o25"},{"x":0.3915,"y":0.2863,"size":0.055,"tier":"upper","rotation":2.4,"id":"o26"},{"x":0.5399,"y":0.1619,"size":0.0518,"tier":"upper","rotation":-0.82,"id":"o27"}],"candySlots":[{"x":0.7791,"y":0.8317,"size":0.0691,"tier":"lower","rotation":2.45,"id":"c01"},{"x":0.6499,"y":0.6691,"size":0.0649,"tier":"lower","rotation":3.05,"id":"c02"},{"x":0.5207,"y":0.7313,"size":0.0665,"tier":"lower","rotation":2.72,"id":"c03"},{"x":0.3963,"y":0.7552,"size":0.0672,"tier":"lower","rotation":2.36,"id":"c04"},{"x":0.6308,"y":0.3772,"size":0.0574,"tier":"middle","rotation":3.68,"id":"c05"},{"x":0.4155,"y":0.5447,"size":0.0617,"tier":"middle","rotation":2.54,"id":"c06"},{"x":0.6069,"y":0.5494,"size":0.0618,"tier":"middle","rotation":2.51,"id":"c07"},{"x":0.5734,"y":0.4394,"size":0.059,"tier":"middle","rotation":-1.22,"id":"c08"}]},"gifts":{"version":1,"note":"x = centre, baseline = bottom of gift (normalized to tree image). Listed in fill order. 'back' gifts render behind the tree, 'front' gifts in front.","largeHeight":0.155,"sizeClasses":{"xs":0.55,"s":0.7,"m":0.85,"l":1.0,"xl":1.15},"halfAt":75,"fullAt":100,"unlockAt":50,"slots":[{"id":"g01","x":0.3987,"baseline":1.0008,"scale":1.0,"layer":"front","asset":"gift_red_bells"},{"id":"g02","x":0.6204,"baseline":1.0024,"scale":0.85,"layer":"front","asset":"gift_purple_gold"},{"id":"g03","x":0.2632,"baseline":0.9769,"scale":1.15,"layer":"back","asset":"gift_green_red"},{"id":"g04","x":0.7592,"baseline":0.9769,"scale":1.0,"layer":"back","asset":"gift_blue_silver"},{"id":"g05","x":0.5104,"baseline":1.0152,"scale":0.7,"layer":"front","asset":"gift_red_gold"},{"id":"g06","x":0.8453,"baseline":1.0104,"scale":0.55,"layer":"front","asset":"gift_green_red"},{"id":"g07","x":0.1802,"baseline":1.004,"scale":0.85,"layer":"front","asset":"gift_blue_silver"},{"id":"g08","x":0.8852,"baseline":0.9848,"scale":0.85,"layer":"back","asset":"gift_purple_gold"},{"id":"g09","x":0.3014,"baseline":1.0167,"scale":0.7,"layer":"front","asset":"gift_purple_gold"},{"id":"g10","x":0.7137,"baseline":1.0183,"scale":0.55,"layer":"front","asset":"gift_red_bells"},{"id":"g11","x":0.1116,"baseline":0.9864,"scale":0.85,"layer":"back","asset":"gift_red_gold"},{"id":"g12","x":0.441,"baseline":1.0231,"scale":0.55,"layer":"front","asset":"gift_blue_silver"},{"id":"g13","x":0.941,"baseline":1.0072,"scale":0.7,"layer":"front","asset":"gift_red_gold"}]},"stars":{"version":1,"note":"tip = treetop point (normalized to tree image). Each star: width as fraction of tree image width; anchor = point inside the star image (normalized) placed on the treetop.","tip":[0.4976,0.0088],"levels":[{"level":1,"asset":"star_level-1","width":0.15,"anchor":[0.5,0.8],"unlockAt":0},{"level":2,"asset":"star_level-2","width":0.152,"anchor":[0.5,0.8],"unlockAt":25},{"level":3,"asset":"star_level-3","width":0.16,"anchor":[0.5,0.8],"unlockAt":50},{"level":4,"asset":"star_level-4","width":0.168,"anchor":[0.5,0.8],"unlockAt":75},{"level":5,"asset":"star_level-5","width":0.205,"anchor":[0.5,0.52],"unlockAt":100}]},"lighting":{"version":1,"note":"Spiral is computed from the silhouette profile and passes through the shadowed tier bands. bulbOverrides: {index: [x,y]} pins individual bulbs (set from the dashboard editor).","enabled":true,"activateAt":25,"color":"#ffe2a8","coreColor":"#fff8e6","brightness":0.9,"bulbSize":1.0,"glow":0.75,"speed":1.0,"spacing":0.03,"widthFactor":0.9,"droop":0.022,"bandPull":1.0,"cableOpacity":0.16,"richness":{"25":0.68,"50":0.72,"75":0.88,"100":1.0},"coverage":{"25":0.55,"50":0.75,"75":0.9,"100":1.0},"bands":[0.122,0.1818,0.26,0.3405,0.4282,0.5383,0.6499,0.7472,0.8748],"profile":[[0.0088,0.496,0.4984],[0.0231,0.4856,0.5104],[0.0375,0.4753,0.5183],[0.0518,0.4785,0.5175],[0.0662,0.4649,0.5303],[0.0805,0.4713,0.5247],[0.0949,0.437,0.5582],[0.1093,0.4346,0.5614],[0.1244,0.4474,0.5478],[0.1388,0.3995,0.5925],[0.1531,0.4123,0.5861],[0.1675,0.4195,0.5774],[0.1818,0.4123,0.6188],[0.1962,0.3652,0.6332],[0.2105,0.382,0.6172],[0.2249,0.3923,0.6053],[0.24,0.3732,0.6252],[0.2544,0.3437,0.6619],[0.2687,0.3405,0.6587],[0.2831,0.3389,0.6603],[0.2974,0.374,0.626],[0.3118,0.3565,0.6515],[0.3262,0.2887,0.7129],[0.3405,0.2943,0.7081],[0.3557,0.3046,0.6962],[0.37,0.3469,0.6571],[0.3844,0.3134,0.6754],[0.3987,0.319,0.6802],[0.4131,0.2472,0.7552],[0.4274,0.2488,0.7536],[0.4418,0.256,0.7472],[0.4561,0.2695,0.7344],[0.4713,0.3014,0.6978],[0.4856,0.2464,0.7552],[0.5,0.2217,0.7807],[0.5144,0.2217,0.7823],[0.5287,0.2265,0.7791],[0.5431,0.2368,0.7687],[0.5574,0.2568,0.7488],[0.5718,0.264,0.7289],[0.5869,0.2018,0.7951],[0.6013,0.1707,0.8278],[0.6156,0.1699,0.8309],[0.63,0.177,0.823],[0.6443,0.201,0.803],[0.6587,0.2113,0.7919],[0.673,0.2057,0.7951],[0.6874,0.1651,0.8317],[0.7026,0.1276,0.8732],[0.7169,0.1252,0.8756],[0.7313,0.1324,0.8708],[0.7456,0.1547,0.8485],[0.76,0.189,0.8166],[0.7743,0.2033,0.8054],[0.7887,0.1659,0.8333],[0.803,0.1164,0.8684],[0.8182,0.1093,0.8939],[0.8325,0.1148,0.8884],[0.8469,0.138,0.8652],[0.8612,0.1483,0.8557],[0.8756,0.201,0.8054],[0.89,0.1938,0.8086],[0.9043,0.2695,0.7648],[0.9187,0.2823,0.7257],[0.9338,0.3836,0.6292]],"centerX":0.4976,"shadowGrid":{"n":96,"data":"ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffedffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff817fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff895effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff808f636effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff64876b5effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd4824c6054ff7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5f7e4a537e5affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5c5e41574258ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff758fc89140373638ff8a8a5effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff52579888572830628a8149f1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3d43655e34435d5f3a3bffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff782c2e204649191929ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff606e8671ff6d5d3b5275834d394d61c375806fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff534c75649c7643889ca48f4d6c8568693950ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4d3f293b22213cba94b3a640263e3c2f3ee7ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff45462c1c1263464e5d323114173043ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4650433020150208091f273a4697ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff74947d978d7c6c744214141615241d365e72808b8f73866cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff43525c5f7a81593a0f43372f333f493831447f895f655342ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3e38302718113a7b7954564b5769865f10182a2d3644ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4032221222579d7b6572347484a1a1a64f22383effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff363e6aa8b08e8e954727398844a6677f2d30ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff706a51406fae9eac87ab6248040620102b561d34484e6164ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7effe8ff64765a504474348847210c11130e050c121f36526a63ffb5ff7afeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff626e869c9482704627261c0d11080e20232e352a18263b445f76878294816d5effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff59423e6a4a8f6346431e180615193747424e61562b23336d6193995267423a52ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4c3c303039273f2d1508253e394d6c62697c8e94902948222b372b2e3647ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff41353b2b0e190b3c7270634d4da8589ca0989f7b3c160c0f24315f47ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff311d294f7a769a8a7f7d502c376aac98b0b2ac5e1d201e2bffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff93a5ffffff6f865163593a72a4ab90b4819c4b1b243fa1427d986e7c3a2341504965ffffffffff93ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff736b998e939d748c64532f27774cb667416d1b0a0303410a40696a30243444526961868a81857083ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4a4d62806a9d7e7b47422314744425270e080e1408080902060a1738415e6f7b92608874613dffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd951414797726d54733c2011010b0e1114192a221b1417180b11273266664e7273a060493ed8ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff433d312a442b304a1d14021c2a2933282c4f35272b2c2d280c181a3e721b2c4626333acbffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffbbbd321a112107106276574558433a55592f2b43485a675a400c0619111f2135b739ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff30201e170d1d3e778480666879458f283e4a736f71724b501011161617293bffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8a4a3a234b326397adb89981957887864d0724725f598f7a9baa7c653c222a4125445054ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6d3d3847a7bfb19f9c90ae9385a13e4b03413986908d8f9c9e9bacb98d3d1c443c7cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff788171de756e5b4e2c66937ec6967eb0622b9c59070a04102f8a6c3b8190bd9fbca497713c2d4f546869ff76ff7affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7d598299946b4a312b5532308f59345a6a27023d050a0f100b0a1f161f7537725759913f485a552b314562748f8b644affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed46415a635d5a82754a2d1d130e07380b0204040f1d1c2216130d06011b04316326283a3857718c775e486d68583f50ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff493c38393a92825f4c351a0f0708100c0b0b2533324732222a231c1201040204111e23584d9099bc945d433a334848ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff523a303728351d452a130b1b28221b19123c535153423a48453528100c0806042c1c5240398b3f6e412e3a4bffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3dff3311191c050b484937332f26836369745741484c735e4c653c130b0c0a041a571f2c64283040ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2e1c1c130f4e8373695234201539968b7075534d6e7092a067431a18161918130a060e111824ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe75cee454038211a0e3a4280302e215698aba29794783d63678a86a3ab696f1b23222b3c2e2a17182c38ff7efaff68ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff65ffff5b675a3e422b2e3171445d785d444232398ec6be946c2b298174788c859ba995754c2f3b3d6167736f4c303c33566156ffff82ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7a6d7c8e98846f5f3f38a7b6a9c1a7897b63534443b0896c42490d2d5c9797919297979bafa55e4047636b887f4e6b71455c788b7b8d6f6effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff495d796b795c4069a1ae9faaac9e988472423c1f604c1700021827976457aaada3b3782f384b4e6177899ab5a6716a5d60716f4e41ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff9f504471684e59322a42a8a6918a93556d4527160e05080a090a074516446759a2b9695b2b4b67698d7aad876d7c5044634d4a4cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc03b2f2c603a24206649482b78451e82322202040d12171616130901194d2f7c4676111b306e256643447074222d45322b3fccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe6a44654302a381f0a0b0c033c19060b0405041924211f23211e150f0103050d04040001052c06294f0c321e2c27394fffffe6ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3e4cffff140d0b0909140e08090a0c092c36462d3835313b36260a0c0a0b0e12120609080607090d09102230ff3941ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff201d1d11172523161715140e1c2f3b2a30613b4f4d43313012101719292d250c130c0f11131d191c32ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff4c3c2a3d2e265c443d2d2c3025328283653c42344957515a686a5f17171828274548692f161c1a22304959353741ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7b7cb5675d674f3e221e395f604659413b1b233c76766d604286746f7f834c48742c1c273b3450512f1819242225263a5d646d5c66e86f64ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8174ff585650483a2b2c81909d91548a59375293a6b99a7174775491419a8fa1ad742317283b4a595d718d9d825525332636474e485459494fff6e93fcffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5e547c96939b8c664d3c3d4074967b5b653a73a8a3b6ae9397828e7f330e89779aa996a69d342a3b4e64635b81754e302b2f33383c46535d6a8f927699765761ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6236545d565b4e96a1a8b7b290646b4a4588a9bac3acb9879b835d250f707299bebe7f2e25306b4e5c7d63748ca6b9b57f8e8c4f465a6e7578616d5b3b43ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff9146362f417392c2b6b9ae8c8e796a2d46507e53797329a8441f040409815d6a977c141c3b57678d6e8a7b9caa92b0ac80725a4c7b41635257454e46e8ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3cab333c32406e4da673727d457966241a203510723a072806010c100a0e232a1807020128503c9b5471a9777ac75a9490532e2376402b4252374434efffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3836313b75362c62360e763d0b0502010105050807080e22191b14110a0104060a06101f4b5c32812a3f56913910050d361f4a3c383855ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff34170f1106100c0c0a050509080111151a12131220372a313123240b081112100d020214061d5608231b1505080e0e0e172cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeeff3824282416111917120f0f110d05201f372c271d1a1d365351464b401213161c1d241a08070708090d0f11060a12161d2e23253b4beeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6bffff4039342a192c3b362a1f1d1a1255956f654c4b3d321d4d585c756b4e595b1d22282b323b2e0c0f0f131b202625201418222b3b462f3affffffffd1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5effff6b6d7b535f725332657a7a5b423a3023230d375882797159474c2d80459886ab8e44091e233836364c5f6c44181e223a44655c635928272e44637854546b5effffff7dffffffffffffffffffffffffffffffffffffffffffffffffffff7c7c859493737e6a4735325e957f615339755b9ebdbeb298757a605949221aa694a1af789b252f3e373c534d6a5f3e3222303a55607a793a2834323744486a826c8e87ff7d89f5ffffffffffffffffffffffffffffffffffffffffffffffff575c777d8f767f795447a1b4ae988c57513e5ca9bca99ea0939f71a0674e235a609fc6c1681621214b4b494f6962789db1a866405a6c849cadaeb17840455b67777d708f837e6060ffffffffffffffffffffffffffffffffffffffffffffffffffae3f3c64576b7c50838dbda29c5d243d2e7f9276c8af88b388739e3f4a0b06156d8f91731206225a5c8b797e7f8c9a853e1b392b9183ac95bfa88d505b466f838e5b724d3ba8ffffffffffffffffffffffffffffffffffffffffffffffffffffff5252352b39285135436b2d6e2c441905063590603e57853e53631e1106070a07375e0f03021f1b699a5d97779ea1b7b5a4481f6a2d5aaf375b662757864c4643492f4d53ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3f3bff5c311c291f291505090307142c252b097f3c0f2503030d13110d0904080b0d100a042a7e27726756bc58a2921e0638403148842f1729385d345154389856ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2f2e382e0a0f090a0816272317150e0605050502071b1d231c1a100a181a1c1c1e0f0020042a8127478a46410304031304090a090b2519523531455dffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff3d231a181a131c4c5152373020160f0e0c0535423e3c2f2f1e1c182f33373a321f1a0107020d04060d0b0e171608100a0d0d0f1a140e1426ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff95ff36332d361e171337634e31301f1a181e15283f47444b4142301c49464c5652524f2d12080e0e090d1013161f1c11120c111618213533213034ff4affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5c5f5a404347462a599f898a863f2d22201d18377b7273696e58613f5f1e5465383d3d3e71513d1d131d1514242a2f314d53596f40181b212a435b473943504fffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7dff7effff485052342720405b9b7a3c412e2e42608e8eaea9897579664e6f633b4e53504c4d2b3247482c0b292e34323f3e414760626342435a202d2f2e435e50f5ffb5c4e6ffffffffffffffffffffffffffffffffffffffffffffffffff7aae787e6d87695d3e749aabada07b4b5a3f3f412f7d9eaf9e99908877987364184585676462733140586567351916413e485f664b5f6d87a2a4a1be9e3036505a728e65768968735affffffffffffffffffffffffffffffffffffffffffff645855768369534ba2ccb4aba092867f7e5f824a417992a4c9a87cb2897ba14a56128736687f897c5154626d918f90481f486a5260887f6c7e8b85a2a79a8b4a4567754e6b648174545dffffffffffffffffffffffffffffffffffffffffffff46473f456a573a6c96b6b1baa3b59891914e9a3c293e3f7f573c79573962662243010350979ea0a9975c746783938a51331d534d5e7f7d8d7695a9b2a5b4895f5b4f597f4c6c62513c52ffffffffffffffffffffffffffffffffffffffffffffff503c463f3141423d6781646583426e49315e100d09291d27106b3600490f0507070a803dc0a0aa4756718f7d949ba894613e4928744a4aa46a5c866d404d26385e3d3f4940453645d4ffffffffffffffffffffffffffffffffffffffffffffffffff4d3c3853253944351a7a3f0a57140605121c20120d0908060303020c10130e0c059448aa9b5d28565d7c98b9b6a87c170f0a2966104a6c213a6848161d2d53323f52384052ffffffffffffffffffffffffffffffffffffffffffffffffffffff60ff4f38ff2e4221130f0b070908091a2e422c291d1a150f07061a2a23201912101d5b2956090c1e49554183557a683009090a0e0f0a10060a080a101526333e3b3fff7effffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff342e251b161a171b606e6e54503f3835100a3b4e523d4332242317130d040e0a05050c410c2e6e400f1014141e2129272715181b1c1d243342ffcaffc6ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff51413b2a32212b2d3c7f7b6d537d3a2417132d6376684f493c362f21150f141616130e0d0f0e10111411242c33444138372e2424302737454dffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffbd423d3f3735cdff718faa90753b5d26282b465987827b784c4e53323c132126342726311c2526232b2c222229374d6f72734bff333f383aff44ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff749264653b3c2e3d81ff7a97937b575324f0692e37081f304fff253c333e555752ff363d3138324f5d8ad543ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff55ef49534affa1fffffff2797757464e3a3de5291115140e1039ff3944423d4663689effffff90e36cc7484646ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffbfffffffff5454ffde8e513cffff111e26301e11b4ffbeffffffff854a49ffffffffffff35ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff222f3b54311d1cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffb82f47576f452a23ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2b2b6a60814d382affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff433263538c31622b92ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff331f6c38467f1f5a36241cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd7ff223affffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"},"bulbOverrides":{}},"progression":{"version":1,"target":1000,"milestones":[25,50,75,100],"premiumAt":25,"luxuryAt":50,"candyAt":75,"giftAt":50,"lightsAt":25,"ornamentCurve":[[0,0.03],[25,0.32],[50,0.58],[75,0.82],[100,1.0]],"candyCurve":[[75,0.0],[100,1.0]],"giftCurve":[[50,0.08],[75,0.5],[100,1.0]],"points":{"follow":1,"sub":10,"resub":10,"giftSub":10,"donationPerUnit":2,"bitsPer100":1,"raid":0},"tempOrnamentLifetimeSec":600,"maxTempOrnaments":8,"completeMessage":"Thank you! Our community tree is complete!"},"tree_geometry":{"TW":1254,"TH":1254,"TOP":11,"BOT":1243,"FOLIAGE_BOT":1171,"CX":624.0,"bands":[153,228,326,427,537,675,815,937,1097],"ornaments":27,"candies":8,"gifts":13},"overrides":{"note":"Default layout chosen by the seller (from layout code). Applied on top of the generated configs.","ornaments":{"slots":[{"x":0.5429,"y":0.4759,"size":0.0616,"tier":"middle","rotation":-0.89,"id":"o01","scale":1},{"x":0.4593,"y":0.1104,"size":0.0509,"tier":"upper","rotation":-1.34,"id":"o02","scale":1},{"x":0.2347,"y":0.8304,"size":0.0681,"tier":"lower","rotation":2.09,"id":"o03","scale":1},{"x":0.5165,"y":0.8348,"size":0.0693,"tier":"lower","rotation":2.31,"id":"o04","scale":1},{"x":0.3581,"y":0.3724,"size":0.0573,"tier":"middle","rotation":3.47,"id":"o05","scale":1},{"x":0.5495,"y":0.2293,"size":0.055,"tier":"upper","rotation":0.07,"id":"o06","scale":1},{"x":0.3382,"y":0.5266,"size":0.0618,"tier":"middle","rotation":0.92,"id":"o07","scale":1},{"x":0.7323,"y":0.4319,"size":0.0597,"tier":"middle","rotation":3.13,"id":"o08","scale":1},{"x":0.162,"y":0.7181,"size":0.0693,"tier":"lower","rotation":-2.11,"id":"o09","scale":1},{"x":0.3976,"y":0.6213,"size":0.0646,"tier":"middle","rotation":2.73,"id":"o10","scale":1},{"x":0.2787,"y":0.6345,"size":0.0646,"tier":"middle","rotation":-0.66,"id":"o11","scale":1},{"x":0.693,"y":0.5638,"size":0.0622,"tier":"middle","rotation":3.4,"id":"o12","scale":1},{"x":0.4527,"y":0.4891,"size":0.0587,"tier":"middle","rotation":-1.08,"id":"o13","scale":1},{"x":0.6222,"y":0.7401,"size":0.0675,"tier":"lower","rotation":0.31,"id":"o14","scale":1},{"x":0.3866,"y":0.2029,"size":0.0532,"tier":"upper","rotation":-2.45,"id":"o15","scale":1},{"x":0.7169,"y":0.8216,"size":0.0673,"tier":"lower","rotation":3.47,"id":"o16","scale":1},{"x":0.2017,"y":0.6124,"size":0.0657,"tier":"lower","rotation":-3.81,"id":"o17","scale":1},{"x":0.7983,"y":0.6213,"size":0.0647,"tier":"lower","rotation":2.12,"id":"o18","scale":1},{"x":0.2815,"y":0.7456,"size":0.0669,"tier":"lower","rotation":-2.88,"id":"o19","scale":1},{"x":0.2721,"y":0.4275,"size":0.0596,"tier":"middle","rotation":3.29,"id":"o20","scale":1},{"x":0.5848,"y":0.826,"size":0.0644,"tier":"middle","rotation":3.67,"id":"o21","scale":1},{"x":0.4505,"y":0.2403,"size":0.0539,"tier":"upper","rotation":-3.87,"id":"o22","scale":1},{"x":0.4417,"y":0.324,"size":0.0565,"tier":"middle","rotation":0.4,"id":"o23","scale":1},{"x":0.5121,"y":0.5992,"size":0.0634,"tier":"middle","rotation":-3.69,"id":"o24","scale":1},{"x":0.565,"y":0.313,"size":0.0563,"tier":"upper","rotation":1.97,"id":"o25","scale":1},{"x":0.3915,"y":0.2863,"size":0.055,"tier":"upper","rotation":2.4,"id":"o26","scale":1},{"x":0.5716,"y":0.1501,"size":0.0518,"tier":"upper","rotation":-0.82,"id":"o27","scale":1}],"candySlots":[{"x":0.838,"y":0.815,"size":0.0691,"tier":"lower","rotation":2.45,"id":"c01","scale":1},{"x":0.6971,"y":0.7115,"size":0.0649,"tier":"lower","rotation":3.05,"id":"c02","scale":1},{"x":0.4901,"y":0.7181,"size":0.0665,"tier":"lower","rotation":2.72,"id":"c03","scale":1},{"x":0.3963,"y":0.7552,"size":0.0672,"tier":"lower","rotation":2.36,"id":"c04","scale":1},{"x":0.6486,"y":0.2712,"size":0.0574,"tier":"middle","rotation":3.68,"id":"c05","scale":1},{"x":0.4155,"y":0.5447,"size":0.0617,"tier":"middle","rotation":2.54,"id":"c06","scale":1},{"x":0.6069,"y":0.5494,"size":0.0618,"tier":"middle","rotation":2.51,"id":"c07","scale":1},{"x":0.6156,"y":0.4099,"size":0.059,"tier":"middle","rotation":-1.22,"id":"c08","scale":1}]},"gifts":{"slots":[{"id":"g01","x":0.3987,"baseline":1.0008,"scale":1,"layer":"front","asset":"gift_red_bells"},{"id":"g02","x":0.6204,"baseline":1.0024,"scale":0.85,"layer":"front","asset":"gift_purple_gold"},{"id":"g03","x":0.2632,"baseline":0.9769,"scale":1.15,"layer":"back","asset":"gift_green_red"},{"id":"g04","x":0.7592,"baseline":0.9769,"scale":1,"layer":"back","asset":"gift_blue_silver"},{"id":"g05","x":0.5104,"baseline":1.0152,"scale":0.7,"layer":"front","asset":"gift_red_gold"},{"id":"g06","x":0.8453,"baseline":1.0104,"scale":0.55,"layer":"front","asset":"gift_green_red"},{"id":"g07","x":0.1802,"baseline":1.004,"scale":0.85,"layer":"front","asset":"gift_blue_silver"},{"id":"g08","x":0.8852,"baseline":0.9848,"scale":0.85,"layer":"back","asset":"gift_purple_gold"},{"id":"g09","x":0.3014,"baseline":1.0167,"scale":0.7,"layer":"front","asset":"gift_purple_gold"},{"id":"g10","x":0.7137,"baseline":1.0183,"scale":0.55,"layer":"front","asset":"gift_red_bells"},{"id":"g11","x":0.1116,"baseline":0.9864,"scale":0.85,"layer":"back","asset":"gift_red_gold"},{"id":"g12","x":0.441,"baseline":1.0231,"scale":0.55,"layer":"front","asset":"gift_blue_silver"},{"id":"g13","x":0.941,"baseline":1.0072,"scale":0.7,"layer":"front","asset":"gift_red_gold"}]},"stars":{"tip":[0.4976,0.0088],"levels":[{"level":1,"asset":"star_level-1","width":0.15,"anchor":[0.5,0.8],"unlockAt":0},{"level":2,"asset":"star_level-2","width":0.152,"anchor":[0.5,0.8],"unlockAt":25},{"level":3,"asset":"star_level-3","width":0.16,"anchor":[0.5,0.8],"unlockAt":50},{"level":4,"asset":"star_level-4","width":0.168,"anchor":[0.5,0.8],"unlockAt":75},{"level":5,"asset":"star_level-5","width":0.205,"anchor":[0.5,0.52],"unlockAt":100}]},"lighting":{"widthFactor":0.9,"droop":0.022,"spacing":0.03,"bandPull":1,"cableOpacity":0.16,"bulbOverrides":{}}}};


/* ---- src/configuration/settings.js ---- */
/* Streamer-facing settings with defaults. In StreamElements these map to fields.json (Phase 3). */
(function (NS) {
  'use strict';
  NS.DEFAULT_SETTINGS = {
    appearance: {
      treeSize: 1.0,          // multiplier of the fitted size
      offsetX: 0, offsetY: 0, // fraction of viewport
      ornamentSize: 1.0,
      ornamentDensity: 1.0,   // 0.4 .. 1.0 of available slots
      giftDensity: 1.0,
      giftSizeVariation: 1.0, // 0 = all large, 1 = full xs..xl range
      starSize: 1.0,
      swing: true,
      showProgressBar: true,
      progressBarPosition: 'bottom', // bottom | top
      snow: false
    },
    lighting: {
      enabled: true, activateAt: 25, color: '#ffe2a8',
      brightness: 0.9, glow: 0.75, speed: 1.0, bulbSize: 1.0, density: 1.0
    },
    usernames: {
      show: true, font: "'Cinzel', 'Trajan Pro', Georgia, serif", fontSize: 1.0,
      color: '#fff6e0', outline: true, durationMs: 2000,
      showExisting: true, existingIntervalSec: 25, maxConcurrent: 2
    },
    progression: {
      target: 1000,
      stage2At: 25, stage3At: 50, stage4At: 75,   // real % where stages 2-4 begin (stage 5 = 100%)
      giftAt: 50, candyAt: 75,
      milestones: [25, 50, 75, 100],
      tempLifetimeSec: 600, maxTemp: 8
    },
    points: { follow: 1, sub: 10, resub: 10, giftSub: 10, tipPerUnit: 2, bitsPer100: 1, raidFlat: 0, raidPerViewer: 0 },
    events: { followOrnament: true, minTipForOrnament: 1, bigTip: 20, minBitsForOrnament: 100 },
    chat: { enabled: true, command: '!ornament', subOnly: false, userCooldownSec: 300, globalCooldownSec: 5 },
    text: {
      title: 'CHRISTMAS COMMUNITY GOAL',
      subtitle: "LET'S DECORATE THE TREE!",
      completeMessage: 'Thank you! Our community tree is complete!'
    }
  };
})(window.XTree = window.XTree || {});


/* ---- src/configuration/fields-map.js ---- */
/* AUTO-GENERATED by tools/build_fields.py — StreamElements fieldData → engine settings. */
(function (NS) {
  'use strict';
  const MAP = {
 "goalTarget": "progression.target",
 "stage2At": "progression.stage2At",
 "stage3At": "progression.stage3At",
 "stage4At": "progression.stage4At",
 "giftAt": "progression.giftAt",
 "candyAt": "progression.candyAt",
 "ptsFollow": "points.follow",
 "ptsSub": "points.sub",
 "ptsResub": "points.resub",
 "ptsGiftSub": "points.giftSub",
 "ptsTip": "points.tipPerUnit",
 "ptsBits": "points.bitsPer100",
 "ptsRaidFlat": "points.raidFlat",
 "ptsRaidViewer": "points.raidPerViewer",
 "followOrnament": "events.followOrnament",
 "minTip": "events.minTipForOrnament",
 "bigTip": "events.bigTip",
 "minBits": "events.minBitsForOrnament",
 "chatEnabled": "chat.enabled",
 "chatCommand": "chat.command",
 "chatSubOnly": "chat.subOnly",
 "chatUserCd": "chat.userCooldownSec",
 "chatGlobalCd": "chat.globalCooldownSec",
 "maxTemp": "progression.maxTemp",
 "treeSize": "appearance.treeSize",
 "offsetX": "appearance.offsetX",
 "offsetY": "appearance.offsetY",
 "ornamentSize": "appearance.ornamentSize",
 "ornamentDensity": "appearance.ornamentDensity",
 "giftDensity": "appearance.giftDensity",
 "giftSizeVariation": "appearance.giftSizeVariation",
 "starSize": "appearance.starSize",
 "swing": "appearance.swing",
 "snow": "appearance.snow",
 "showBar": "appearance.showProgressBar",
 "barPosition": "appearance.progressBarPosition",
 "lightsEnabled": "lighting.enabled",
 "lightsAt": "lighting.activateAt",
 "lightColor": "lighting.color",
 "lightBrightness": "lighting.brightness",
 "lightGlow": "lighting.glow",
 "bulbSize": "lighting.bulbSize",
 "lightSpeed": "lighting.speed",
 "lightDensity": "lighting.density",
 "namesShow": "usernames.show",
 "namesSize": "usernames.fontSize",
 "namesColor": "usernames.color",
 "namesOutline": "usernames.outline",
 "namesExisting": "usernames.showExisting",
 "namesInterval": "usernames.existingIntervalSec",
 "textTitle": "text.title",
 "textSubtitle": "text.subtitle",
 "textComplete": "text.completeMessage"
};
  const DEFAULTS = {"goalTarget": 1000, "stage2At": 25, "stage3At": 50, "stage4At": 75, "giftAt": 50, "candyAt": 75, "ptsFollow": 1, "ptsSub": 10, "ptsResub": 10, "ptsGiftSub": 10, "ptsTip": 2, "ptsBits": 1, "ptsRaidFlat": 0, "ptsRaidViewer": 0, "followOrnament": true, "minTip": 1, "bigTip": 20, "minBits": 100, "chatEnabled": true, "chatCommand": "!ornament", "chatSubOnly": false, "chatUserCd": 300, "chatGlobalCd": 5, "tempLifetimeMin": 10, "maxTemp": 8, "treeSize": 1, "offsetX": 0, "offsetY": 0, "ornamentSize": 1, "ornamentDensity": 1, "giftDensity": 1, "giftSizeVariation": 1, "starSize": 1, "swing": true, "snow": false, "showBar": true, "barPosition": "bottom", "lightsEnabled": true, "lightsAt": 25, "lightColor": "#ffe2a8", "lightBrightness": 0.9, "lightGlow": 0.75, "bulbSize": 1, "lightSpeed": 1, "lightDensity": 1, "namesShow": true, "namesFont": "Cinzel", "namesSize": 1, "namesColor": "#fff6e0", "namesOutline": true, "namesDuration": 2, "namesExisting": true, "namesInterval": 25, "textTitle": "CHRISTMAS COMMUNITY GOAL", "textSubtitle": "LET'S DECORATE THE TREE!", "textComplete": "Thank you! Our community tree is complete!", "layoutCode": "", "previewProgress": "off", "testName": "SnowyStar", "testAmount": 5, "countTests": false, "btnTestFollow": "follow", "btnTestSub": "sub", "btnTestResub": "resub", "btnTestGift": "giftsub", "btnTestTip": "tip", "btnTestCheer": "cheer", "btnTestRaid": "raid", "btnTestChat": "chat", "campaignKey": "main", "btnExport": "export", "importCode": "", "btnImport": "import", "resetConfirm": false, "btnResetDecor": "resetDecor", "btnResetCampaign": "resetCampaign", "assetBaseUrl": "", "widgetDuration": 1};
  function setPath(o, path, v) { const p = path.split('.'); let t = o; for (let i = 0; i < p.length - 1; i++) t = t[p[i]] = t[p[i]] || {}; t[p[p.length - 1]] = v; }
  function toSettings(fd) {
    fd = Object.assign({}, DEFAULTS, fd || {});
    const s = NS.U.clone(NS.DEFAULT_SETTINGS);
    for (const [k, path] of Object.entries(MAP)) {
      let v = fd[k];
      const def = DEFAULTS[k];
      if (typeof def === 'number') { v = parseFloat(v); if (!isFinite(v)) v = def; }
      if (typeof def === 'boolean') v = v === true || v === 'true';
      if (typeof def === 'string') v = String(v == null ? def : v);
      setPath(s, path, v);
    }
    s.progression.tempLifetimeSec = Math.max(1, parseFloat(fd.tempLifetimeMin) || 10) * 60;
    s.usernames.durationMs = Math.round(Math.max(1, parseFloat(fd.namesDuration) || 2) * 1000);
    if (fd.namesFont) s.usernames.font = "'" + String(fd.namesFont).replace(/['";<>]/g, '') + "', Georgia, serif";
    const pg = s.progression;
    pg.stage3At = Math.max(pg.stage3At, pg.stage2At + 1); pg.stage4At = Math.max(pg.stage4At, pg.stage3At + 1);
    pg.milestones = [pg.stage2At, pg.stage3At, pg.stage4At, 100];
    return s;
  }
  NS.Fields = { toSettings, DEFAULTS, MAP };
})(window.XTree = window.XTree || {});


/* ---- src/placement/scene.js ---- */
/* Scene builder: turns a progress value (+ optional supporter ownership) into the
   exact set of decorations to draw. Fully deterministic, so the same progress
   always renders the same tree (stable after reloads). */
(function (NS) {
  'use strict';
  const U = NS.U;
  const RANK = { basic: 0, premium: 1, luxury: 2 };
  const CATS = ['basic', 'premium', 'luxury'];

  function assetsBy(cfg, category) {
    return cfg.assets.assets.filter(a => a.category === category).map(a => a.id);
  }

  function stageOf(p, prog) {
    if (p >= 100) return 5;
    if (p >= 75) return 4;
    if (p >= prog.luxuryAt) return 3;
    if (p >= prog.premiumAt) return 2;
    return 1;
  }

  /* progress at which slot index i first becomes visible */
  function revealAt(i, total, curve) {
    for (let p = 0; p <= 100; p += 0.25) {
      if (Math.round(U.curve(curve, p) * total) >= i + 1) return p;
    }
    return 101;
  }

  /* Deterministic ornament category life-cycle for slot i at progress p. */
  function categoryAt(i, a, p, prog) {
    const h0 = U.hash('cat', i), h1 = U.hash('up1', i), h2 = U.hash('up2sel', i), h3 = U.hash('up2', i);
    let cat, catSince = a;
    if (a < prog.premiumAt) cat = 'basic';
    else if (a < prog.luxuryAt) cat = h0 < 0.18 ? 'basic' : 'premium';
    else cat = h0 < 0.68 ? 'luxury' : 'premium';
    if (cat === 'basic') {
      const from = Math.max(prog.premiumAt, a);
      const u1 = from + h1 * Math.max(0, 72 - from);         // every basic is upgraded by ~72%
      if (p >= u1) { cat = 'premium'; catSince = u1; }
    }
    if (cat === 'premium' && h2 < 0.55) {
      const from = Math.max(prog.luxuryAt, catSince);
      const u2 = from + h3 * Math.max(0, 97 - from);
      if (p >= u2) cat = 'luxury';
    }
    return cat;
  }

  function pickDesign(list, i, salt) {
    // stride through designs so neighbours in fill order differ
    const k = (i * 5 + Math.floor(U.hash(salt, i) * 3)) % list.length;
    return list[k];
  }

  const DEMO_NAMES = ['SnowyStar', 'CocoaQueen', 'PixelElf', 'JingleJen', 'NorthPoleNate', 'FrostByte',
    'MistletoeMia', 'GingerSnapz', 'TinselTom', 'HollyJolly', 'YuleLogan', 'CandyCaneKai', 'SleighRider',
    'Snowflake_88', 'ReindeerRex', 'WinterWisp', 'EggnogEmma', 'CozyCrafter', 'StarlightSam', 'PeppermintPia',
    'LumiVT', 'AuroraBorealis', 'KringleKid', 'BlizzardBea', 'FiresideFin', 'GlitterGhost', 'SugarPlum',
    'NutcrackerNed', 'IcicleIvy', 'MerryMika', 'TwinkleToes', 'ChestnutCharlie', 'FrostyFiona', 'NoelNova',
    'EvergreenEli', 'WreathWren', 'SantasHelper', 'BellRinger', 'SnowAngel', 'CarolCat'];

  /**
   * @param {number} p progress percent (any value; visuals capped at 100)
   * @param {object} cfg XTree.CONFIG (merged with overrides)
   * @param {object} settings streamer settings
   * @param {object} [live] { ornaments: {slotId:{owner,category,assetId,temp}}, gifts:{slotId:{owner}} }
   * @param {object} [opt]  { demoOwners: bool }
   */
  /* Streamer-configurable stage thresholds (in real %) are mapped onto the
     canonical 0/25/50/75/100 design curves, so every curve stays valid. */
  function progressMapper(settings) {
    const pg = (settings && settings.progression) || {};
    const s2 = U.clamp(+pg.stage2At || 25, 1, 97), s3 = U.clamp(+pg.stage3At || 50, s2 + 1, 98), s4 = U.clamp(+pg.stage4At || 75, s3 + 1, 99);
    const pts = [[0, 0], [s2, 25], [s3, 50], [s4, 75], [100, 100]];
    return (x) => U.curve(pts, U.clamp(x, 0, 100));
  }

  function buildScene(p, cfg, settings, live, opt) {
    opt = opt || {};
    const map = progressMapper(settings);
    const pg = settings.progression || {};
    const prog = Object.assign({}, cfg.progression, { premiumAt: 25, luxuryAt: 50,
      giftAt: map(pg.giftAt != null ? +pg.giftAt : (pg.stage3At || cfg.progression.giftAt)),
      candyAt: map(pg.candyAt != null ? +pg.candyAt : (pg.stage4At || cfg.progression.candyAt)) });
    const vp = map(U.clamp(p, 0, 100));
    const stage = stageOf(vp, prog);
    const app = settings.appearance;
    const lists = { basic: assetsBy(cfg, 'ornament-basic'), premium: assetsBy(cfg, 'ornament-premium'), luxury: assetsBy(cfg, 'ornament-luxury') };
    const candies = assetsBy(cfg, 'candy');
    const allowed = vp >= prog.luxuryAt ? 2 : vp >= prog.premiumAt ? 1 : 0;

    // ---- ornaments
    const slots = cfg.ornaments.slots;
    const maxOrn = Math.max(1, Math.round(Math.min(slots.length, cfg.ornaments.maxOrnaments || slots.length) * U.clamp(app.ornamentDensity, 0.2, 1)));
    let count = Math.round(U.curve(prog.ornamentCurve, vp) * maxOrn);
    const liveOrn = (live && live.ornaments) || {};
    const ornaments = [];
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const owned = liveOrn[slot.id];
      if (i >= count && !owned) continue;
      const a = revealAt(i, maxOrn, prog.ornamentCurve);
      let cat = i < count ? categoryAt(i, a, vp, prog) : 'basic';
      let assetId = null;
      if (owned && owned.category && RANK[owned.category] > RANK[cat]) cat = owned.category;
      if (owned && owned.temp) cat = 'basic';
      if (RANK[cat] > allowed) cat = CATS[allowed];
      if (owned && owned.assetId && lists[cat].indexOf(owned.assetId) >= 0) assetId = owned.assetId;
      if (!assetId) assetId = pickDesign(lists[cat], i, 'd-' + cat);
      ornaments.push({
        key: slot.id, index: i, slot, category: cat, assetId,
        owner: owned ? owned.owner : (opt.demoOwners ? DEMO_NAMES[i % DEMO_NAMES.length] : null),
        temp: !!(owned && owned.temp)
      });
    }

    // ---- candies (75%+)
    const cslots = cfg.ornaments.candySlots || [];
    const nC = vp >= prog.candyAt ? Math.round(U.curve(prog.candyCurve, vp) * cslots.length * U.clamp(app.ornamentDensity, 0.2, 1)) : 0;
    const candyOut = [];
    for (let i = 0; i < Math.min(nC, cslots.length); i++) {
      // keep canes frequent: every other candy is a cane
      const canes = candies.filter(c => c.indexOf('cane') >= 0), others = candies.filter(c => c.indexOf('cane') < 0);
      const list = i % 2 === 0 ? canes : others;
      const id = list[(i * 3 + Math.floor(U.hash('cd', i) * 4)) % list.length];
      candyOut.push({ key: cslots[i].id, index: i, slot: cslots[i], assetId: id });
    }

    // ---- gifts (50%+)
    const gcfg = cfg.gifts, gslots = gcfg.slots;
    const maxG = Math.max(1, Math.round(gslots.length * U.clamp(app.giftDensity, 0.2, 1)));
    const nG = vp >= prog.giftAt ? Math.round(U.curve(prog.giftCurve, vp) * maxG) : 0;
    const liveG = (live && live.gifts) || {};
    const gifts = [];
    for (let i = 0; i < gslots.length; i++) {
      const s = gslots[i];
      if (!(i < nG || (vp >= prog.giftAt && liveG[s.id]))) continue;
      const sc = 1 + (s.scale - 1) * U.clamp(app.giftSizeVariation, 0, 1.3);
      gifts.push({ key: s.id, index: i, slot: s, assetId: s.asset, scale: sc,
        owner: liveG[s.id] ? liveG[s.id].owner : (opt.demoOwners ? DEMO_NAMES[(i * 7 + 3) % DEMO_NAMES.length] : null) });
    }

    // ---- lights
    const L = cfg.lighting, ls = settings.lighting;
    const lightOn = ls.enabled && vp >= map(ls.activateAt != null ? +ls.activateAt : L.activateAt);
    let richness = 0, coverage = 0;
    if (lightOn) {
      const keys = Object.keys(L.richness).map(Number).sort((a, b) => a - b);
      for (const k of keys) if (vp >= k) { richness = L.richness[k]; coverage = L.coverage[k]; }
      if (!richness) { richness = L.richness[keys[0]]; coverage = L.coverage[keys[0]]; }
    }

    return { progress: p, visualProgress: vp, realProgress: U.clamp(p, 0, 100), stage, starLevel: stage, ornaments, candies: candyOut, gifts,
      lights: { on: lightOn, richness, coverage } };
  }

  NS.Scene = { buildScene, stageOf, progressMapper, RANK, DEMO_NAMES };
})(window.XTree = window.XTree || {});


/* ---- src/renderer/assets.js ---- */
/* Image loading + high-quality pre-scaled bitmap cache (aspect ratio always preserved). */
(function (NS) {
  'use strict';
  class AssetStore {
    constructor(cfg, baseUrl) {
      this.cfg = cfg;
      this.base = baseUrl || '';
      this.byId = {};
      for (const a of cfg.assets.assets) this.byId[a.id] = a;
      this.images = {};
      this.cache = new Map();
      this.missing = [];
    }
    url(a) { return this.base + a.file; }
    load(onProgress) {
      const list = Object.values(this.byId);
      let done = 0;
      return Promise.all(list.map(a => new Promise(res => {
        const img = new Image();
        img.decoding = 'async';
        if (/^https?:/.test(this.base)) img.crossOrigin = 'anonymous';
        img.onload = () => { this.images[a.id] = img; done++; onProgress && onProgress(done, list.length); res(); };
        img.onerror = () => {
          // never substitute artwork: report and skip
          this.missing.push(a.file); done++;
          console.warn('[XTree] Missing asset:', a.file);
          onProgress && onProgress(done, list.length); res();
        };
        img.src = this.url(a);
      }))).then(() => this.missing);
    }
    meta(id) { return this.byId[id]; }
    has(id) { return !!this.images[id]; }
    /* Returns a canvas of the whole image scaled to `w` device pixels wide (bucketed),
       downsampled in halving steps for crisp, alias-free results. */
    scaled(id, w) {
      const img = this.images[id];
      if (!img) return null;
      w = Math.max(4, Math.ceil(w / 6) * 6);
      const key = id + '@' + w;
      let c = this.cache.get(key);
      if (c) return c;
      const ratio = img.naturalHeight / img.naturalWidth;
      let src = img, sw = img.naturalWidth, sh = img.naturalHeight;
      while (sw / 2 > w) {
        const t = document.createElement('canvas');
        t.width = Math.round(sw / 2); t.height = Math.round(sh / 2);
        const tc = t.getContext('2d'); tc.imageSmoothingQuality = 'high';
        tc.drawImage(src, 0, 0, t.width, t.height);
        src = t; sw = t.width; sh = t.height;
      }
      c = document.createElement('canvas');
      c.width = w; c.height = Math.max(1, Math.round(w * ratio));
      const cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high';
      cx.drawImage(src, 0, 0, c.width, c.height);
      this.cache.set(key, c);
      if (this.cache.size > 600) this.cache.delete(this.cache.keys().next().value);
      return c;
    }
    clearCache() { this.cache.clear(); }
  }
  NS.AssetStore = AssetStore;
})(window.XTree = window.XTree || {});


/* ---- src/animations/fx.js ---- */
/* Procedural effects only: sparkles, glows, glitter, snow. No artwork is generated here. */
(function (NS) {
  'use strict';
  const U = NS.U;

  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    const v = m ? parseInt(m[1], 16) : 0xffe2a8;
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }

  function glowSprite(rgb, size, falloff) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), r = size / 2;
    const gr = g.createRadialGradient(r, r, 0, r, r, r);
    const [R, G, B] = rgb;
    gr.addColorStop(0, `rgba(${R},${G},${B},1)`);
    gr.addColorStop(falloff || 0.25, `rgba(${R},${G},${B},0.45)`);
    gr.addColorStop(0.6, `rgba(${R},${G},${B},0.10)`);
    gr.addColorStop(1, `rgba(${R},${G},${B},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, size, size);
    return c;
  }

  function bulbCore(rgb, size) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), r = size / 2;
    const [R, G, B] = rgb;
    const gr = g.createRadialGradient(r * 0.85, r * 0.8, 0, r, r, r);
    gr.addColorStop(0, 'rgba(255,255,250,1)');
    gr.addColorStop(0.35, `rgba(${Math.min(255, R + 20)},${Math.min(255, G + 20)},${Math.min(255, B + 30)},1)`);
    gr.addColorStop(0.75, `rgba(${R},${Math.round(G * 0.88)},${Math.round(B * 0.6)},0.95)`);
    gr.addColorStop(1, `rgba(${R},${Math.round(G * 0.8)},${Math.round(B * 0.5)},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(r, r, r, 0, Math.PI * 2); g.fill();
    return c;
  }

  /* four-point glint used for elegant golden sparkles */
  function glintSprite(size, rgb) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), r = size / 2;
    const [R, G, B] = rgb || [255, 206, 120];
    const halo = g.createRadialGradient(r, r, 0, r, r, r * 0.5);
    halo.addColorStop(0, `rgba(${R},${G},${B},0.9)`); halo.addColorStop(1, `rgba(${R},${G},${B},0)`);
    g.fillStyle = halo; g.fillRect(0, 0, size, size);
    g.fillStyle = `rgba(${Math.min(255, R + 10)},${Math.min(255, G + 22)},${Math.min(255, B + 60)},1)`;
    g.beginPath();
    const a = r * 0.08;
    g.moveTo(r, 0); g.quadraticCurveTo(r + a, r - a, size, r); g.quadraticCurveTo(r + a, r + a, r, size);
    g.quadraticCurveTo(r - a, r + a, 0, r); g.quadraticCurveTo(r - a, r - a, r, 0); g.fill();
    return c;
  }

  class Particles {
    constructor() {
      this.list = [];
      this.glint = glintSprite(64);
      this.dot = glowSprite([255, 214, 140], 32, 0.15);
      this.flake = glowSprite([255, 255, 255], 24, 0.35);
    }
    burst(x, y, opts) {
      opts = opts || {};
      const n = opts.count || 10, sp = opts.speed || 60, sz = opts.size || 14;
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2, v = sp * (0.35 + Math.random() * 0.75);
        this.list.push({ x: x + (Math.random() - 0.5) * (opts.spread || 0), y: y + (Math.random() - 0.5) * (opts.spreadY || opts.spread || 0),
          vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - (opts.lift || 10), g: opts.gravity != null ? opts.gravity : 30,
          life: (opts.life || 900) * (0.6 + Math.random() * 0.6), age: -(opts.delay || 0) * Math.random(),
          size: sz * (0.5 + Math.random() * 0.8), rot: Math.random() * 0.6, kind: Math.random() < (opts.glintRatio != null ? opts.glintRatio : 0.6) ? 'glint' : 'dot',
          drag: opts.drag || 2.2 });
      }
    }
    rain(rect, count, opts) {
      opts = opts || {};
      for (let i = 0; i < count; i++) {
        this.list.push({ x: rect.x + Math.random() * rect.w, y: rect.y + Math.random() * rect.h * 0.4,
          vx: (Math.random() - 0.5) * 12, vy: 20 + Math.random() * 40, g: 10,
          life: (opts.life || 2600) * (0.6 + Math.random() * 0.6), age: -Math.random() * (opts.spreadMs || 1400),
          size: (opts.size || 10) * (0.5 + Math.random() * 0.9), rot: Math.random(), kind: Math.random() < 0.45 ? 'glint' : 'dot', drag: 0.4 });
      }
    }
    get active() { return this.list.length > 0; }
    step(dt) {
      const s = dt / 1000;
      for (const p of this.list) {
        p.age += dt;
        if (p.age < 0) continue;
        const d = Math.exp(-p.drag * s);
        p.vx *= d; p.vy = p.vy * d + p.g * s;
        p.x += p.vx * s; p.y += p.vy * s;
      }
      this.list = this.list.filter(p => p.age < p.life);
    }
    draw(ctx) {
      if (!this.list.length) return;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const p of this.list) {
        if (p.age < 0) continue;
        const t = p.age / p.life;
        const a = Math.sin(Math.PI * Math.min(1, t * 1.1)) * (p.kind === 'glint' ? 0.8 : 0.6);
        const sz = p.size * (p.kind === 'glint' ? (0.6 + 0.4 * Math.sin(Math.PI * t)) : 0.6);
        ctx.globalAlpha = U.clamp(a, 0, 1);
        const img = p.kind === 'glint' ? this.glint : this.dot;
        ctx.drawImage(img, p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      ctx.restore();
    }
  }

  class Snow {
    constructor() { this.flakes = []; this.sprite = glowSprite([255, 255, 255], 24, 0.35); }
    resize(w, h, n) {
      this.w = w; this.h = h;
      this.flakes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h,
        r: 1 + Math.random() * 2.4, v: 12 + Math.random() * 22, ph: Math.random() * 6 }));
    }
    draw(ctx, dt, t) {
      ctx.save(); ctx.globalAlpha = 0.55;
      for (const f of this.flakes) {
        f.y += f.v * dt / 1000; f.x += Math.sin(t / 1600 + f.ph) * 0.18;
        if (f.y > this.h + 5) { f.y = -5; f.x = Math.random() * this.w; }
        const s = f.r * 3;
        ctx.drawImage(this.sprite, f.x - s / 2, f.y - s / 2, s, s);
      }
      ctx.restore();
    }
  }

  NS.FX = { hexToRgb, glowSprite, bulbCore, glintSprite, Particles, Snow };
})(window.XTree = window.XTree || {});


/* ---- src/renderer/lights.js ---- */
/* Spiral light generator. Bulbs follow a descending helix wrapped around the
   tree silhouette; each front wrap passes through a shadowed tier band, and
   bulbs are nudged into the darkest nearby foliage so they look tucked under
   the branches. All output is normalized to the tree image. */
(function (NS) {
  'use strict';
  const U = NS.U;

  function decodeGrid(g) {
    const n = g.n, d = g.data, arr = new Uint8Array(n * n);
    for (let i = 0; i < n * n; i++) arr[i] = parseInt(d.substr(i * 2, 2), 16);
    return { n, arr };
  }

  function makeHalfWidth(profile) {
    const ys = profile.map(p => p[0]);
    const hw = profile.map(p => (p[2] - p[1]) / 2);
    const cx = profile.map(p => (p[2] + p[1]) / 2);
    const sm = hw.map((_, i) => {
      let s = 0, c = 0;
      for (let k = -3; k <= 3; k++) { const j = i + k; if (j >= 0 && j < hw.length) { s += hw[j]; c++; } }
      return s / c;
    });
    return function (y) {
      if (y <= ys[0]) return { hw: sm[0], cx: cx[0] };
      for (let i = 1; i < ys.length; i++) if (y <= ys[i]) {
        const t = (y - ys[i - 1]) / (ys[i] - ys[i - 1]);
        return { hw: U.lerp(sm[i - 1], sm[i], t), cx: U.lerp(cx[i - 1], cx[i], t) };
      }
      return { hw: sm[sm.length - 1], cx: cx[cx.length - 1] };
    };
  }

  function generate(L, opts) {
    opts = opts || {};
    const density = U.clamp(opts.density || 1, 0.4, 2);
    const bands = L.bands.slice();
    const n = bands.length;
    const gapFirst = bands[1] - bands[0], gapLast = bands[n - 1] - bands[n - 2];
    const yc = (u) => {
      if (u <= 0) return bands[0] + u * gapFirst;
      if (u >= n - 1) return bands[n - 1] + (u - (n - 1)) * gapLast;
      const i = Math.floor(u), t = u - i;
      return U.lerp(bands[i], bands[i + 1], t);
    };
    const shape = makeHalfWidth(L.profile);
    const grid = L.shadowGrid ? decodeGrid(L.shadowGrid) : null;
    const gval = (x, y) => {
      if (!grid) return 128;
      const gx = Math.floor(x * grid.n), gy = Math.floor(y * grid.n);
      if (gx < 0 || gy < 0 || gx >= grid.n || gy >= grid.n) return 255;
      return grid.arr[gy * grid.n + gx];
    };
    const wf = L.widthFactor, droop = L.droop;
    const spacing = L.spacing / density;
    const bulbs = [], path = [];
    let px = null, py = null, acc = spacing * 0.5, idx = 0;
    const uStart = 0.75, uEnd = n - 1 + 0.3; // start one wrap below the very top (star area)
    for (let u = uStart; u <= uEnd; u += 0.0012) {
      const th = u * Math.PI * 2;
      const s = Math.sin(th), c = Math.cos(th);
      const y0 = yc(u);
      const sh = shape(y0);
      const x = sh.cx + sh.hw * wf * s;
      const y = y0 + droop * s * s * U.clamp(sh.hw / 0.3, 0.3, 1.2);
      if (px !== null) acc += Math.hypot(x - px, y - py);
      px = x; py = y;
      path.push([x, y, c]);
      if (acc >= spacing) {
        acc = 0;
        let bx = x, by = y;
        if (grid && c > -0.1 && L.bandPull > 0) {
          // tuck into darkest neighbouring foliage cell
          let best = gval(bx, by), bdx = 0, bdy = 0;
          const step = 1 / grid.n;
          for (let dy = -2; dy <= 2; dy++) for (let dx = -1; dx <= 1; dx++) {
            const v = gval(x + dx * step, y + dy * step) + (Math.abs(dy) + Math.abs(dx)) * 6;
            if (v < best) { best = v; bdx = dx * step; bdy = dy * step; }
          }
          bx += bdx * 0.7 * L.bandPull; by += bdy * 0.7 * L.bandPull;
        }
        const inside = gval(bx, by) < 255;
        bulbs.push({ i: idx, x: bx, y: by, depth: c, edge: Math.abs(s), phase: U.hash('ph', idx) * Math.PI * 2,
          inside, seq: (idx * 0.6180339887) % 1 });
        idx++;
      }
    }
    const ov = L.bulbOverrides || {};
    for (const b of bulbs) if (ov[b.i]) { b.x = ov[b.i][0]; b.y = ov[b.i][1]; b.pinned = true; }
    return { bulbs, path };
  }

  NS.Lights = { generate };
})(window.XTree = window.XTree || {});


/* ---- src/renderer/labels.js ---- */
/* Temporary username labels: DOM text (textContent only, never HTML),
   queued, collision-avoiding, 200ms in / 1600ms hold / 200ms out by default. */
(function (NS) {
  'use strict';
  const U = NS.U;

  class LabelManager {
    constructor(layer, engine) {
      this.layer = layer; this.engine = engine;
      this.queue = []; this.active = [];
    }
    get settings() { return this.engine.settings.usernames; }
    /* target: { anchor:[x,y] css px, below:bool, avoid:[rects], kind } */
    push(name, targetFn, opts) {
      const clean = U.sanitizeName(name);
      if (!clean || !this.settings.show) return;
      this.queue.push({ name: clean, targetFn, opts: opts || {} });
      if (this.queue.length > 40) this.queue.shift();
      this.pump();
    }
    pump() {
      const max = this.settings.maxConcurrent || 2;
      while (this.active.length < max && this.queue.length) {
        const job = this.queue.shift();
        const placed = this.place(job);
        if (!placed) { this.queue.unshift(job); break; }
      }
    }
    place(job) {
      const t = job.targetFn();
      if (!t) return true; // target vanished: drop silently
      const s = this.settings, eng = this.engine;
      const el = document.createElement('div');
      el.className = 'xt-label' + (job.opts.variant ? ' xt-label--' + job.opts.variant : '');
      el.textContent = job.name;
      const fs = Math.max(11, eng.unit * 0.026 * (s.fontSize || 1));
      el.style.fontSize = fs + 'px';
      el.style.fontFamily = s.font;
      el.style.color = s.color;
      if (!s.outline) el.style.textShadow = 'none';
      el.style.visibility = 'hidden';
      this.layer.appendChild(el);
      const w = el.offsetWidth, h = el.offsetHeight;
      const [ax, ay] = t.anchor;
      const gap = fs * 0.25;
      const cands = t.below === false
        ? [[ax - w / 2, ay - h - gap], [ax + gap * 3, ay - h / 2], [ax - w - gap * 3, ay - h / 2], [ax - w / 2, ay + gap]]
        : [[ax - w / 2, ay + gap], [ax + t.halfW + gap, ay - h * 0.2], [ax - t.halfW - w - gap, ay - h * 0.2], [ax - w / 2, ay - t.h - h - gap]];
      const vw = eng.width, vh = eng.height;
      const avoid = this.active.map(a => a.rect).concat(t.avoid || []);
      let best = null;
      for (const [x0, y0] of cands) {
        const x = U.clamp(x0, 4, vw - w - 4), y = U.clamp(y0, 4, vh - h - 4);
        const r = { x, y, w, h };
        if (!avoid.some(a => overlap(a, r))) { best = r; break; }
      }
      if (!best) {
        if (this.active.length) { el.remove(); return false; } // wait for a free spot
        best = { x: U.clamp(cands[0][0], 4, vw - w - 4), y: U.clamp(cands[0][1], 4, vh - h - 4), w, h };
      }
      el.style.left = best.x + 'px'; el.style.top = best.y + 'px';
      const dur = s.durationMs || 2000;
      const fade = Math.min(200, dur * 0.1);
      el.style.visibility = 'visible';
      el.animate([
        { opacity: 0, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)', offset: fade / dur },
        { opacity: 1, transform: 'translateY(0)', offset: 1 - fade / dur },
        { opacity: 0, transform: 'translateY(-2px)' }
      ], { duration: dur, easing: 'ease-out', fill: 'forwards' });
      const rec = { el, rect: best };
      this.active.push(rec);
      setTimeout(() => {
        el.remove();
        this.active = this.active.filter(a => a !== rec);
        this.pump();
      }, dur + 30);
      return true;
    }
    clear() { this.queue = []; this.active.forEach(a => a.el.remove()); this.active = []; }
    get busy() { return this.active.length > 0 || this.queue.length > 0; }
  }
  function overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  NS.LabelManager = LabelManager;
})(window.XTree = window.XTree || {});


/* ---- src/renderer/engine.js ---- */
/* XTree.Engine — core renderer. Platform-agnostic: it knows nothing about
   StreamElements; adapters (preview dashboard, SE widget) feed it scenes/events.

   Layer order (back → front):
   back canvas : rear light glow · rear gifts · TREE (original image, never altered)
   front canvas: branch illumination · cable · bulbs · strings · ornaments · candies ·
                 star glow + star · front gifts · sparkles/celebration · snow
   DOM         : username labels · completion message · progress bar               */
(function (NS) {
  'use strict';
  const U = NS.U, FX = NS.FX;

  const DEFAULT_LAYERS = { rearFx: true, rearGifts: true, tree: true, illumination: true, bulbs: true,
    strings: true, ornaments: true, candies: true, star: true, frontGifts: true, fx: true, labels: true, progress: true };
  const CANDY_FACTOR = { cane: 1.3, wrapped: 1.0, lolly: 1.2, cookie: 1.15 };

  class Engine {
    constructor(container, opts) {
      this.root = container;
      this.cfg = opts.config;
      this.settings = U.deepMerge(U.clone(NS.DEFAULT_SETTINGS), opts.settings || {});
      this.assets = new NS.AssetStore(this.cfg, opts.assetBase || '');
      this.layers = Object.assign({}, DEFAULT_LAYERS);
      this.items = new Map();
      this.scene = null;
      this.starState = { level: 1, from: null, t0: 0, dur: 1800 };
      this.particles = new FX.Particles();
      this.snow = new FX.Snow();
      this.celebration = null;
      this.points = { current: 0, target: this.cfg.progression.target };
      this.t = 0; this.last = U.now();
      this.backDirty = true;
      this.onFrame = null;
      this._build();
      this.labels = new NS.LabelManager(this.labelLayer, this);
      this.rebuildLights();
    }

    /* ------------------------------------------------------------ setup */
    _build() {
      const r = this.root;
      r.classList.add('xt-root');
      this.back = document.createElement('canvas'); this.back.className = 'xt-canvas';
      this.front = document.createElement('canvas'); this.front.className = 'xt-canvas';
      this.labelLayer = document.createElement('div'); this.labelLayer.className = 'xt-labels';
      this.msg = document.createElement('div'); this.msg.className = 'xt-message';
      this.bar = this._buildBar();
      r.append(this.back, this.front, this.labelLayer, this.msg, this.bar);
      this.bctx = this.back.getContext('2d');
      this.fctx = this.front.getContext('2d');
      this._ro = new ResizeObserver(() => this.layout());
      this._ro.observe(r);
    }
    _buildBar() {
      const bar = document.createElement('div'); bar.className = 'xt-progress';
      const title = document.createElement('div'); title.className = 'xt-progress__title';
      const track = document.createElement('div'); track.className = 'xt-progress__track';
      const fill = document.createElement('div'); fill.className = 'xt-progress__fill';
      const shine = document.createElement('div'); shine.className = 'xt-progress__shine';
      fill.appendChild(shine); track.appendChild(fill);
      for (const m of [25, 50, 75, 100]) {
        const tick = document.createElement('div'); tick.className = 'xt-progress__tick'; tick.style.left = m + '%';
        tick.dataset.m = m; track.appendChild(tick);
      }
      const meta = document.createElement('div'); meta.className = 'xt-progress__meta';
      const pct = document.createElement('span'); pct.className = 'xt-progress__pct';
      const sub = document.createElement('span'); sub.className = 'xt-progress__sub';
      const pts = document.createElement('span'); pts.className = 'xt-progress__pts';
      meta.append(pct, sub, pts);
      bar.append(title, track, meta);
      this._bar = { title, fill, pct, pts, sub, track };
      return bar;
    }

    async init(onProgress) {
      const missing = await this.assets.load(onProgress);
      this.missing = missing;
      this.layout();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
      return missing;
    }

    rebuildLights() {
      const ls = this.settings.lighting;
      this.lightModel = NS.Lights.generate(this.cfg.lighting, { density: ls.density });
      const rgb = FX.hexToRgb(ls.color || this.cfg.lighting.color);
      this.sprites = { glow: FX.glowSprite(rgb, 64, 0.22), illum: FX.glowSprite(rgb, 64, 0.05), core: FX.bulbCore(rgb, 32) };
      this.backDirty = true;
    }

    updateSettings(patch) {
      const prevLight = JSON.stringify(this.settings.lighting);
      this.settings = U.deepMerge(this.settings, patch);
      if (JSON.stringify(this.settings.lighting) !== prevLight) this.rebuildLights();
      this.layout();
      if (this._lastArgs) this.setProgress(this._lastArgs.p, Object.assign({}, this._lastArgs.opts, { animate: false }));
    }
    setConfig(cfg) { this.cfg = cfg; this.assets.cfg = cfg; this.rebuildLights(); this.layout(); if (this._lastArgs) this.setProgress(this._lastArgs.p, Object.assign({}, this._lastArgs.opts, { animate: false })); }

    /* ------------------------------------------------------------ layout */
    get geo() {
      const t = this.cfg.assets.assets.find(a => a.id === 'tree');
      return { TW: t.width, TH: t.height, ry: t.height / t.width };
    }
    layout() {
      const rect = this.root.getBoundingClientRect();
      const W = Math.max(50, rect.width), H = Math.max(50, rect.height);
      this.width = W; this.height = H;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [this.back, this.front]) {
        c.width = Math.round(W * this.dpr); c.height = Math.round(H * this.dpr);
        c.style.width = W + 'px'; c.style.height = H + 'px';
      }
      const app = this.settings.appearance, showBar = app.showProgressBar && this.layers.progress;
      const ry = this.geo.ry;
      const ymin = -0.17, ymax = showBar ? 1.2 : 1.07;
      const xspan = 1.08;
      const unit = Math.min(W / xspan, H / (ymax - ymin)) * U.clamp(app.treeSize, 0.3, 1.6);
      this.unit = unit;
      const stageH = (ymax - ymin) * unit;
      this.ox = W / 2 - 0.5 * unit + (app.offsetX || 0) * W;
      this.oy = (H - stageH) / 2 - ymin * unit + (app.offsetY || 0) * H;
      this.treeW = unit; this.treeH = unit * ry;
      // progress bar placement (DOM) under the gift area
      const b = this.bar;
      b.style.display = showBar ? '' : 'none';
      const bw = unit * 0.66;
      b.style.width = bw + 'px';
      b.style.left = (this.ox + unit * 0.5 - bw / 2) + 'px';
      const top = app.progressBarPosition === 'top' ? this.oy - unit * 0.165 : this.oy + this.treeH * 1.045;
      b.style.top = top + 'px';
      b.style.fontSize = Math.max(9, unit * 0.022) + 'px';
      this.msg.style.fontSize = Math.max(14, unit * 0.042) + 'px';
      this.msg.style.top = (this.oy + this.treeH * 0.24) + 'px';
      this.msg.style.left = (this.ox + unit * 0.06) + 'px';
      this.msg.style.width = (unit * 0.88) + 'px';
      this.snow.resize(W, H, app.snow ? Math.round(W * H / 9000) : 0);
      this.backDirty = true;
    }
    toPx(nx, ny) { return [this.ox + nx * this.treeW, this.oy + ny * this.treeH]; }
    fromPx(x, y) { return [(x - this.ox) / this.treeW, (y - this.oy) / this.treeH]; }

    /* ------------------------------------------------------------ scene */
    setProgress(p, opts) {
      opts = opts || {};
      this._lastArgs = { p, opts };
      const scene = NS.Scene.buildScene(p, this.cfg, this.settings, opts.live, { demoOwners: opts.demoOwners });
      this.setScene(scene, opts);
      return scene;
    }

    setScene(scene, opts) {
      opts = opts || {};
      const animate = opts.animate !== false;
      const now = this.t;
      const prev = this.scene;
      this.scene = scene;
      const next = new Map();
      const add = (type, e) => next.set(type + ':' + e.key, Object.assign({ type }, e));
      scene.ornaments.forEach(e => add('orn', e));
      scene.candies.forEach(e => add('candy', e));
      scene.gifts.forEach(e => add('gift', e));
      let changes = 0;
      for (const [k, e] of next) {
        const it = this.items.get(k);
        if (!it || it.anim && it.anim.kind === 'out') changes++;
        else if (it.e.assetId !== e.assetId) changes++;
      }
      const bulk = changes > 6;
      const spawned = [];
      for (const [k, e] of next) {
        const it = this.items.get(k);
        if (!it || (it.anim && it.anim.kind === 'out')) {
          const item = { e, anim: animate ? { kind: 'in', t0: now + (bulk ? Math.random() * 350 : 0), dur: bulk ? 500 : (e.type === 'gift' ? 1100 : 1000), quiet: bulk } : null };
          this.items.set(k, item);
          if (animate && !bulk) spawned.push(item);
        } else if (it.e.assetId !== e.assetId) {
          it.prev = it.e; it.e = e;
          it.anim = animate ? { kind: 'up', t0: now + (bulk ? Math.random() * 400 : 0), dur: bulk ? 600 : 1200, quiet: bulk } : null;
          if (animate && !bulk) spawned.push(it);
        } else {
          it.e = e;
        }
      }
      for (const [k, it] of this.items) {
        if (!next.has(k) && !(it.anim && it.anim.kind === 'out')) {
          if (animate) it.anim = { kind: 'out', t0: now, dur: bulk ? 350 : 600 };
          else this.items.delete(k);
        }
      }
      // sparkles for individually added / upgraded items
      for (const it of spawned) {
        const b = this.itemBox(it);
        if (b) this.particles.burst(b.cx, b.cy, { count: it.e.type === 'gift' ? 10 : 7, speed: this.unit * 0.07, size: this.unit * 0.022, spread: b.w * 0.5, life: 900, gravity: 8 });
      }
      // star
      const lvl = scene.starLevel;
      if (lvl !== this.starState.level) {
        if (animate) this.starState = { level: lvl, from: this.starState.level, t0: now, dur: lvl > this.starState.level ? (lvl === 5 ? 2400 : 1800) : 500 };
        else this.starState = { level: lvl, from: null, t0: now, dur: 0 };
        if (animate && lvl > (prev ? prev.starLevel : 1)) this._starSparkle(lvl === 5);
      }
      // lights fade between richness levels
      const L = scene.lights;
      this.lightTarget = L;
      if (!this.lightCur || !animate) this.lightCur = { richness: L.on ? L.richness : 0, coverage: L.on ? L.coverage : 0 };
      this.backDirty = true;
      this._updateBar();
      if (opts.celebrate && scene.visualProgress >= 100) this.celebrate();
    }

    setPoints(current, target) { this.points = { current, target }; this._updateBar(); }

    _updateBar() {
      const s = this.settings.text, b = this._bar;
      const p = this.scene ? this.scene.realProgress : 0;
      b.track.querySelectorAll('.xt-progress__tick').forEach(t => { const m = { 25: 'stage2At', 50: 'stage3At', 75: 'stage4At' }[t.dataset.m]; if (m) t.style.left = (+this.settings.progression[m] || +t.dataset.m) + '%'; });
      b.title.textContent = s.title || '';
      b.sub.textContent = s.subtitle || '';
      b.fill.style.width = U.clamp(p, 0, 100) + '%';
      b.pct.textContent = Math.floor(U.clamp(this.scene ? this.scene.progress : 0, 0, 100)) + '%';
      const cur = Math.round(this.points.current), tgt = Math.round(this.points.target);
      b.pts.textContent = cur.toLocaleString() + ' / ' + tgt.toLocaleString();
      b.track.querySelectorAll('.xt-progress__tick').forEach(t => t.classList.toggle('is-reached', p >= parseFloat(t.style.left)));
    }

    /* ------------------------------------------------------------ geometry of items */
    ornamentGeom(e) {
      const meta = this.assets.meta(e.assetId); if (!meta) return null;
      const app = this.settings.appearance;
      const cb = meta.contentBox, ch = cb[3] - cb[1];
      const sc = U.clamp(meta.defaultScale * (e.slot.scale || 1), meta.minScale, meta.maxScale) * (app.ornamentSize || 1);
      const visH = e.slot.size * this.treeH * sc;
      const k = visH / ch;
      const w = meta.width * k, h = meta.height * k;
      const [sx, sy] = this.toPx(e.slot.x, e.slot.y);
      const str = (this.cfg.ornaments.stringLength || 0) * this.treeH;
      return { meta, k, w, h, sx, sy, ax: sx, ay: sy + str, hx: meta.attachment[0] * w, hy: meta.attachment[1] * h, visH,
        contentW: (cb[2] - cb[0]) * k };
    }
    candyGeom(e) {
      const meta = this.assets.meta(e.assetId); if (!meta) return null;
      const cb = meta.contentBox, cw = cb[2] - cb[0], ch = cb[3] - cb[1];
      const f = CANDY_FACTOR[meta.subtype] || 1.1;
      const longest = e.slot.size * this.treeH * f * (e.slot.scale || 1) * (this.settings.appearance.ornamentSize || 1);
      const k = longest / Math.max(cw, ch);
      const [sx, sy] = this.toPx(e.slot.x, e.slot.y);
      const ccx = ((cb[0] + cb[2]) / 2) * k, ccy = ((cb[1] + cb[3]) / 2) * k;
      return { meta, k, w: meta.width * k, h: meta.height * k, cx: sx, cy: sy + ch * k * 0.42, ccx, ccy, visH: ch * k, visW: cw * k };
    }
    giftGeom(e) {
      const meta = this.assets.meta(e.assetId); if (!meta) return null;
      const cb = meta.contentBox, ch = cb[3] - cb[1];
      const visH = this.cfg.gifts.largeHeight * this.treeH * e.scale;
      const k = visH / ch;
      const [cx, base] = this.toPx(e.slot.x, e.slot.baseline);
      const ccx = ((cb[0] + cb[2]) / 2) * k;
      return { meta, k, w: meta.width * k, h: meta.height * k, x: cx - ccx, y: base - cb[3] * k, cx, base, visH, visW: (cb[2] - cb[0]) * k, top: base - visH };
    }
    itemBox(it) {
      const e = it.e;
      if (e.type === 'orn') { const g = this.ornamentGeom(e); if (!g) return null; return { cx: g.ax, cy: g.ay + g.visH * 0.55, w: g.contentW, h: g.visH, top: g.ay, bottom: g.ay + g.visH }; }
      if (e.type === 'candy') { const g = this.candyGeom(e); if (!g) return null; return { cx: g.cx, cy: g.cy, w: g.visW, h: g.visH, top: g.cy - g.visH / 2, bottom: g.cy + g.visH / 2 }; }
      const g = this.giftGeom(e); if (!g) return null; return { cx: g.cx, cy: g.base - g.visH / 2, w: g.visW, h: g.visH, top: g.top, bottom: g.base };
    }
    starGeom(level) {
      const sc = this.cfg.stars, L = sc.levels.find(l => l.level === level) || sc.levels[0];
      const meta = this.assets.meta(L.asset); if (!meta) return null;
      const w = L.width * this.treeW * (this.settings.appearance.starSize || 1);
      const h = w * meta.height / meta.width;
      const [tx, ty] = this.toPx(sc.tip[0], sc.tip[1]);
      return { meta, w, h, x: tx - L.anchor[0] * w, y: ty - L.anchor[1] * h, cx: tx - L.anchor[0] * w + w / 2, cy: ty - L.anchor[1] * h + h * 0.42, L };
    }

    /* ------------------------------------------------------------ public helpers */
    showName(name, ref, opts) {
      const key = ref.type + ':' + ref.key;
      const fn = () => {
        const it = this.items.get(key); if (!it) return null;
        const b = this.itemBox(it); if (!b) return null;
        const st = this.starGeom(this.starState.level);
        const avoid = st ? [{ x: st.x, y: st.y, w: st.w, h: st.h }] : [];
        if (it.e.type === 'gift') return { anchor: [b.cx, b.top], below: false, avoid, halfW: b.w / 2, h: b.h };
        return { anchor: [b.cx, b.bottom], below: true, avoid, halfW: b.w / 2, h: b.h };
      };
      this.labels.push(name, fn, opts);
    }
    showFreeText(name, nx, ny, variant) {
      this.labels.push(name, () => ({ anchor: this.toPx(nx, ny), below: true, avoid: [], halfW: 0, h: 0 }), { variant });
    }

    celebrate(message) {
      this.celebration = { t0: this.t, dur: 3200 };
      const st = this.starGeom(5) || { cx: this.ox + this.treeW / 2, cy: this.oy };
      this.particles.burst(st.cx, st.cy, { count: 30, speed: this.unit * 0.28, size: this.unit * 0.024, life: 1500, gravity: 40, spread: 10 });
      this.particles.rain({ x: this.ox + this.treeW * 0.15, y: this.oy + this.treeH * 0.05, w: this.treeW * 0.7, h: this.treeH * 0.9 }, 70,
        { size: this.unit * 0.02, life: 2600, spreadMs: 1600 });
      const text = U.sanitizeName(message || this.settings.text.completeMessage, 120);
      if (text) {
        this.msg.textContent = text;
        this.msg.getAnimations().forEach(a => a.cancel());
        this.msg.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'scale(1)', offset: 0.08 },
          { opacity: 1, offset: 0.9 }, { opacity: 0 }], { duration: 6500, easing: 'ease-out', fill: 'forwards' });
      }
    }
    milestonePulse() {
      this.particles.rain({ x: this.ox + this.treeW * 0.2, y: this.oy + this.treeH * 0.1, w: this.treeW * 0.6, h: this.treeH * 0.8 }, 22,
        { size: this.unit * 0.018, life: 1800, spreadMs: 900 });
    }
    _starSparkle(final) {
      const self = this;
      setTimeout(() => {
        const st = self.starGeom(self.starState.from || 1);
        if (!st) return;
        self.particles.burst(st.cx, st.cy, { count: final ? 30 : 16, speed: self.unit * (final ? 0.16 : 0.1), size: self.unit * 0.026, life: 1100, gravity: 12, spread: st.w * 0.4 });
      }, 320);
    }

    /* ------------------------------------------------------------ render loop */
    _loop(ts) {
      const now = U.now();
      const dt = Math.min(64, now - this.last); this.last = now; this.t += dt;
      try { this._frame(dt); } catch (err) { console.error('[XTree] frame error', err); }
      if (this.onFrame) this.onFrame(this);
      requestAnimationFrame(this._loop);
    }

    _animState(it) {
      const a = it.anim; if (!a) return { p: 1, kind: null };
      const p = (this.t - a.t0) / a.dur;
      if (p >= 1) {
        if (a.kind === 'out') return { p: 1, kind: 'gone' };
        it.anim = null; it.prev = null; return { p: 1, kind: null };
      }
      return { p: Math.max(0, p), kind: a.kind, quiet: a.quiet, waiting: p < 0 };
    }

    _frame(dt) {
      if (!this.scene) return;
      const anyBackAnim = [...this.items.values()].some(it => it.e.type === 'gift' && it.e.slot.layer === 'back' && it.anim);
      // lights interpolation
      if (this.lightTarget) {
        const tr = this.lightTarget.on ? this.lightTarget.richness : 0, tc = this.lightTarget.on ? this.lightTarget.coverage : 0;
        const k = 1 - Math.exp(-dt / 450);
        const before = this.lightCur.richness;
        this.lightCur.richness += (tr - this.lightCur.richness) * k;
        this.lightCur.coverage += (tc - this.lightCur.coverage) * k;
        if (Math.abs(before - this.lightCur.richness) > 0.002) this.backDirty = true;
      }
      if (this.backDirty || anyBackAnim) { this._drawBack(); this.backDirty = anyBackAnim; }
      this._drawFront(dt);
      for (const [k, it] of this.items) if (it.anim && it.anim.kind === 'out' && (this.t - it.anim.t0) >= it.anim.dur) this.items.delete(k);
    }

    _drawBack() {
      const c = this.bctx, d = this.dpr;
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, this.width, this.height);
      // 2. rear lighting glow (spiral behind the foliage, visible only around edges)
      if (this.layers.rearFx && this.lightCur && this.lightCur.richness > 0.01) {
        const ls = this.settings.lighting;
        c.save(); c.globalCompositeOperation = 'lighter';
        const R = this.unit * 0.02 * ls.bulbSize * (0.6 + ls.glow * 0.5);
        for (const b of this.lightModel.bulbs) {
          if (b.depth > -0.05 || b.depth < -0.7 || b.seq > this.lightCur.coverage) continue;
          const [x, y] = this.toPx(b.x, b.y);
          c.globalAlpha = 0.22 * ls.brightness * this.lightCur.richness * (1 + b.depth);
          c.drawImage(this.sprites.glow, x - R, y - R, R * 2, R * 2);
        }
        c.restore();
      }
      // 3. rear gifts
      if (this.layers.rearGifts) this._drawGifts(c, 'back');
      // 4. tree (original artwork, aspect preserved, never animated)
      if (this.layers.tree) {
        const bmp = this.assets.scaled('tree', this.treeW * d);
        if (bmp) c.drawImage(bmp, this.ox, this.oy, this.treeW, this.treeH);
      }
    }

    _drawGifts(c, layer) {
      const list = [...this.items.values()].filter(it => it.e.type === 'gift' && (it.e.slot.layer || 'front') === layer)
        .sort((a, b) => a.e.slot.baseline - b.e.slot.baseline || b.e.scale - a.e.scale);
      for (const it of list) {
        const st = this._animState(it); if (st.kind === 'gone' || st.waiting) continue;
        const g = this.giftGeom(it.e); if (!g) continue;
        const bmp = this.assets.scaled(it.e.assetId, g.w * this.dpr); if (!bmp) continue;
        let alpha = 1, dy = 0, sy = 1;
        if (st.kind === 'in') {
          alpha = U.easeOutCubic(st.p / 0.45);
          dy = -(1 - U.easeOutCubic(st.p / 0.6)) * this.unit * 0.03;
          // gentle settle: tiny squash after touching down
          const s = U.clamp((st.p - 0.55) / 0.45, 0, 1);
          sy = 1 - Math.sin(s * Math.PI) * 0.025 * (1 - s);
        } else if (st.kind === 'out') alpha = 1 - st.p;
        c.save(); c.globalAlpha = alpha;
        c.translate(g.cx, g.base + dy); c.scale(1, sy);
        c.drawImage(bmp, g.x - g.cx, g.y - g.base, g.w, g.h);
        c.restore();
      }
    }

    _drawFront(dt) {
      const c = this.fctx, d = this.dpr, t = this.t;
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, this.width, this.height);
      const ls = this.settings.lighting, lc = this.lightCur || { richness: 0, coverage: 0 };
      const lightsVisible = lc.richness > 0.01;

      // 5-6. branch illumination, cable, bulbs
      if (lightsVisible) {
        const bulbs = this.lightModel.bulbs;
        const speed = (ls.speed || 1) * 0.0011;
        const rIll = this.unit * 0.04 * ls.glow * ls.bulbSize * (0.6 + 0.5 * lc.richness);
        const rHalo = this.unit * 0.012 * ls.bulbSize * (0.75 + ls.glow * 0.45) * (0.8 + 0.3 * lc.richness);
        const rCore = this.unit * 0.005 * ls.bulbSize;
        const vis = [];
        for (const b of bulbs) {
          if (!b.inside || b.depth < -0.02 || b.seq > lc.coverage) continue;
          const df = U.smooth((b.depth + 0.02) / 0.55);
          const sh = 0.82 + 0.18 * Math.sin(t * speed + b.phase);
          const [x, y] = this.toPx(b.x, b.y);
          vis.push({ x, y, k: ls.brightness * lc.richness * sh * (0.35 + 0.65 * df), edge: b.edge });
        }
        if (this.layers.illumination) {
          c.save(); c.globalCompositeOperation = 'lighter';
          for (const v of vis) { c.globalAlpha = U.clamp(v.k * 0.13, 0, 0.3); c.drawImage(this.sprites.illum, v.x - rIll, v.y - rIll, rIll * 2, rIll * 2); }
          c.restore();
        }
        if (this.layers.bulbs) {
          // nearly invisible cable on the front of the spiral
          const op = this.cfg.lighting.cableOpacity * Math.min(1, lc.richness * 1.5);
          if (op > 0.01) {
            c.save(); c.strokeStyle = `rgba(28,52,22,${op})`; c.lineWidth = Math.max(0.6, this.unit * 0.0011);
            c.beginPath(); let pen = false;
            for (const [nx, ny, dep] of this.lightModel.path) {
              if (dep < 0.15) { pen = false; continue; }
              const [x, y] = this.toPx(nx, ny);
              if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y);
            }
            c.stroke(); c.restore();
          }
          c.save(); c.globalCompositeOperation = 'lighter';
          for (const v of vis) { c.globalAlpha = U.clamp(v.k * 0.55, 0, 0.8); c.drawImage(this.sprites.glow, v.x - rHalo, v.y - rHalo, rHalo * 2, rHalo * 2); }
          c.restore();
          c.save();
          for (const v of vis) {
            const r = rCore * (1 - v.edge * 0.25);
            c.globalAlpha = U.clamp(0.45 + v.k * 0.7, 0, 1);
            c.drawImage(this.sprites.core, v.x - r, v.y - r, r * 2, r * 2);
          }
          c.restore();
        }
      }

      // 7-8. strings + ornaments, 9. candies (sorted top→bottom so lower ones overlap upper ones)
      const items = [...this.items.values()];
      const swing = this.settings.appearance.swing;
      if (this.layers.ornaments) {
        const orns = items.filter(it => it.e.type === 'orn').sort((a, b) => a.e.slot.y - b.e.slot.y);
        for (const it of orns) this._drawOrnament(c, it, t, swing);
      }
      if (this.layers.candies) {
        const cs = items.filter(it => it.e.type === 'candy').sort((a, b) => a.e.slot.y - b.e.slot.y);
        for (const it of cs) this._drawCandy(c, it, t, swing);
      }

      // 10. star
      if (this.layers.star) this._drawStar(c, t);

      // 11. foreground gifts
      if (this.layers.frontGifts) this._drawGifts(c, 'front');

      // 12. sparkles / celebration
      if (this.layers.fx) {
        if (this.celebration) {
          const p = (t - this.celebration.t0) / this.celebration.dur;
          if (p >= 1) this.celebration = null;
          else {
            const a = Math.sin(Math.PI * p) * 0.32;
            const cx = this.ox + this.treeW * 0.5, cy = this.oy + this.treeH * 0.45, R = this.treeH * 0.62;
            c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
            const g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
            g.addColorStop(0, 'rgba(255,214,140,0.55)'); g.addColorStop(0.5, 'rgba(255,190,110,0.18)'); g.addColorStop(1, 'rgba(255,190,110,0)');
            c.fillStyle = g; c.fillRect(cx - R, cy - R, R * 2, R * 2); c.restore();
          }
        }
        this.particles.step(dt);
        this.particles.draw(c);
      }
      if (this.settings.appearance.snow) this.snow.draw(c, dt, t);
      this.labelLayer.style.display = this.layers.labels ? '' : 'none';
    }

    _drawOrnament(c, it, t, swing) {
      const st = this._animState(it); if (st.kind === 'gone' || st.waiting) return;
      const e = it.e, g = this.ornamentGeom(e); if (!g) return;
      const h = U.hash('sw', e.key);
      let ang = (e.slot.rotation || 0) * Math.PI / 180;
      if (swing) ang += Math.sin(t / (3200 + h * 1600) * Math.PI * 2 + h * 6.28) * (1.4 + h * 0.8) * Math.PI / 180;
      let alpha = 1, scale = 1, dy = 0;
      if (st.kind === 'in') {
        alpha = U.easeOutCubic(st.p / 0.4);
        scale = st.quiet ? 1 : 0.72 + 0.28 * U.easeOutBack(st.p, 1.4);
        dy = st.quiet ? 0 : -(1 - U.easeOutCubic(st.p)) * this.unit * 0.012;
        // entry swing that settles
        if (!st.quiet) ang += Math.sin(st.p * Math.PI * 3) * (1 - st.p) * 0.12;
      } else if (st.kind === 'out') alpha = 1 - st.p;
      // string
      if (this.layers.strings && g.ay - g.sy > 0.5) {
        c.save(); c.globalAlpha = alpha * 0.75; c.strokeStyle = '#d9b25e'; c.lineWidth = Math.max(0.6, this.unit * 0.0012);
        c.beginPath(); c.moveTo(g.sx, g.sy); c.lineTo(g.ax + Math.sin(ang) * 0, g.ay + dy); c.stroke(); c.restore();
      }
      const drawOne = (assetId, a, geom) => {
        const bmp = this.assets.scaled(assetId, geom.w * scale * this.dpr); if (!bmp) return;
        c.save(); c.globalAlpha = a;
        c.translate(geom.ax, geom.ay + dy); c.rotate(ang); c.scale(scale, scale);
        c.drawImage(bmp, -geom.hx, -geom.hy, geom.w, geom.h);
        c.restore();
      };
      if (st.kind === 'up' && it.prev) {
        const gp = this.ornamentGeom(it.prev);
        const p = st.p;
        // golden illumination halo during the upgrade
        const glowA = Math.sin(Math.PI * U.clamp(p, 0, 1)) * 0.75;
        if (glowA > 0.01 && !st.quiet) {
          const R = g.visH * 0.9;
          c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = glowA;
          c.drawImage(this.sprites.glow, g.ax - R, g.ay + g.visH * 0.55 - R, R * 2, R * 2); c.restore();
        }
        if (gp) drawOne(it.prev.assetId, 1 - U.smooth((p - 0.25) / 0.5), gp);
        drawOne(e.assetId, U.smooth((p - 0.25) / 0.5), g);
      } else drawOne(e.assetId, alpha, g);
    }

    _drawCandy(c, it, t, swing) {
      const st = this._animState(it); if (st.kind === 'gone' || st.waiting) return;
      const e = it.e, g = this.candyGeom(e); if (!g) return;
      const bmp = this.assets.scaled(e.assetId, g.w * this.dpr); if (!bmp) return;
      const h = U.hash('cs', e.key);
      let ang = (e.slot.rotation || 0) * 1.6 * Math.PI / 180 + (h - 0.5) * 0.2;
      if (swing) ang += Math.sin(t / (4200 + h * 1500) * Math.PI * 2 + h * 6) * 0.6 * Math.PI / 180;
      let alpha = 1, scale = 1;
      if (st.kind === 'in') { alpha = U.easeOutCubic(st.p / 0.4); scale = st.quiet ? 1 : 0.7 + 0.3 * U.easeOutBack(st.p, 1.3); }
      else if (st.kind === 'out') alpha = 1 - st.p;
      c.save(); c.globalAlpha = alpha; c.translate(g.cx, g.cy); c.rotate(ang); c.scale(scale, scale);
      c.drawImage(bmp, -g.ccx, -g.ccy, g.w, g.h); c.restore();
    }

    _drawStar(c, t) {
      const S = this.starState;
      const p = S.from && S.dur ? U.clamp((t - S.t0) / S.dur, 0, 1) : 1;
      if (p >= 1 && S.from) S.from = null;
      const draw = (level, alpha, scale, glowBoost) => {
        const g = this.starGeom(level); if (!g) return;
        const bmp = this.assets.scaled(g.meta.id, g.w * scale * this.dpr); if (!bmp) return;
        // soft warm glow behind the star, richer at higher levels, slow breathing
        const breath = 0.9 + 0.1 * Math.sin(t / 2400 * Math.PI * 2);
        const R = g.w * (0.75 + level * 0.07) * (1 + glowBoost * 0.35);
        c.save(); c.globalCompositeOperation = 'lighter';
        c.globalAlpha = alpha * U.clamp((0.14 + level * 0.045) * breath + glowBoost * 0.5, 0, 1);
        c.drawImage(this.sprites.glow, g.cx - R, g.cy - R, R * 2, R * 2); c.restore();
        c.save(); c.globalAlpha = alpha;
        const ax = g.x + g.L.anchor[0] * g.w, ay = g.y + g.L.anchor[1] * g.h;
        c.translate(ax, ay); c.scale(scale, scale);
        c.drawImage(bmp, -g.L.anchor[0] * g.w, -g.L.anchor[1] * g.h, g.w, g.h);
        c.restore();
      };
      if (S.from && p < 1) {
        const up = S.level > S.from;
        if (!up) { draw(S.from, 1 - p, 1, 0); draw(S.level, p, 1, 0); return; }
        // 1 illuminate old → 2 sparkle → 3 old fades → 4 new appears → 5 settles
        const illum = U.smooth(p / 0.25);
        const oldA = 1 - U.smooth((p - 0.25) / 0.2);
        const newA = U.smooth((p - 0.35) / 0.2);
        const settle = U.clamp((p - 0.35) / 0.65, 0, 1);
        const newScale = 0.86 + 0.14 * U.easeOutBack(settle, 1.6);
        if (oldA > 0) draw(S.from, oldA, 1 + 0.05 * illum, illum);
        if (newA > 0) draw(S.level, newA, newScale, (1 - settle) * 0.9);
      } else draw(S.level, 1, 1, 0);
      // occasional elegant glint on the star
      const gl = (t % 5200) / 5200;
      if (gl < 0.12) {
        const g = this.starGeom(S.level); if (!g) return;
        const a = Math.sin(gl / 0.12 * Math.PI);
        const sz = g.w * 0.32 * a;
        const ang = U.hash('gl', Math.floor(t / 5200)) * Math.PI * 2;
        const gx = g.cx + Math.cos(ang) * g.w * 0.22, gy = g.cy + Math.sin(ang) * g.w * 0.18;
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * 0.85;
        c.drawImage(this.particles.glint, gx - sz / 2, gy - sz / 2, sz, sz); c.restore();
      }
    }

    /* snapshot of handle positions for the dev editor */
    handles() {
      const out = [];
      for (const s of this.cfg.ornaments.slots) out.push({ kind: 'ornament', id: s.id, ref: s, p: this.toPx(s.x, s.y) });
      for (const s of this.cfg.ornaments.candySlots) out.push({ kind: 'candy', id: s.id, ref: s, p: this.toPx(s.x, s.y) });
      for (const s of this.cfg.gifts.slots) out.push({ kind: 'gift', id: s.id, ref: s, p: this.toPx(s.x, s.baseline) });
      out.push({ kind: 'star', id: 'tip', ref: this.cfg.stars, p: this.toPx(this.cfg.stars.tip[0], this.cfg.stars.tip[1]) });
      for (const b of this.lightModel.bulbs) if (b.inside && b.depth > -0.02) out.push({ kind: 'bulb', id: b.i, ref: b, p: this.toPx(b.x, b.y) });
      return out;
    }
  }
  NS.Engine = Engine;
})(window.XTree = window.XTree || {});


/* ---- src/core/campaign.js ---- */
/* Campaign state machine. Platform-agnostic: it receives NORMALIZED events
   (see src/events/normalize-se.js) and returns visual actions for the engine.

   Normalized event: { type, name, amount, id, tier, isTest, giftCount, isSubscriber }
     type: follow | sub | resub | giftsub | tip | cheer | raid | chat

   Persistence goes through an injected store adapter ({ load(): Promise<state>, save(state) }).
   State is compact because SE_API.store replaces the whole value on every write. */
(function (NS) {
  'use strict';
  const U = NS.U;
  const RANK = { basic: 0, premium: 1, luxury: 2 }, CATS = ['basic', 'premium', 'luxury'];
  const MAX_IDS = 200, MAX_FOLLOWS = 1500;

  function shortHash(s) { return Math.floor(U.hash('n', String(s).toLowerCase()) * 2176782335).toString(36); }

  class Campaign {
    /**
     * @param {object} cfg   merged config (slots etc.)
     * @param {function} getSettings returns current streamer settings (contribution values etc.)
     */
    constructor(cfg, getSettings) {
      this.cfg = cfg;
      this.getSettings = getSettings;
      this.state = Campaign.fresh();
      this.cooldowns = {};
    }
    static fresh() {
      return { v: 2, rev: 0, cid: 'c' + Date.now().toString(36), pts: 0,
        orn: {},   // slotId -> { o: owner, c: category, t: 1 if temp, x: expiresMs, s: sinceMs }
        gifts: {}, // slotId -> { o: owner }
        qg: [],    // queued gift owners (gift subs before gifts unlock)
        ms: [],    // milestones already celebrated
        ids: [],   // processed event ids (bounded)
        fol: []    // short hashes of users whose follow already counted (bounded)
      };
    }
    /* Accepts a stored value; returns true if it was valid and adopted. */
    adopt(s) {
      if (!Campaign.valid(s)) return false;
      this.state = Object.assign(Campaign.fresh(), s);
      // drop slots that no longer exist in the layout (e.g. after a layout edit)
      const ok = new Set(this.cfg.ornaments.slots.map(x => x.id));
      for (const k of Object.keys(this.state.orn)) if (!ok.has(k)) delete this.state.orn[k];
      const gok = new Set(this.cfg.gifts.slots.map(x => x.id));
      for (const k of Object.keys(this.state.gifts)) if (!gok.has(k)) delete this.state.gifts[k];
      return true;
    }
    static valid(s) {
      return !!s && typeof s === 'object' && s.v === 2 && typeof s.pts === 'number' && isFinite(s.pts) &&
        typeof s.orn === 'object' && typeof s.gifts === 'object' && Array.isArray(s.ms) && Array.isArray(s.ids);
    }

    get settings() { return this.getSettings(); }
    get target() { return Math.max(1, +(this.settings.progression.target) || 1000); }
    get progress() { return this.state.pts / this.target * 100; }
    stageInfo(p) {
      const pg = this.settings.progression;
      const s2 = +pg.stage2At || 25, s3 = +pg.stage3At || 50;
      return { unlocked: p >= s3 ? 2 : p >= s2 ? 1 : 0 };
    }
    get unlocked() { return this.stageInfo(this.progress).unlocked; }
    get giftAt() { const pg = this.settings.progression; return pg.giftAt != null ? +pg.giftAt : (+pg.stage3At || 50); }

    visibleCount(p) {
      const map = NS.Scene.progressMapper(this.settings);
      const n = this.cfg.ornaments.slots.length * U.clamp(this.settings.appearance.ornamentDensity || 1, 0.2, 1);
      return Math.round(U.curve(this.cfg.progression.ornamentCurve, map(U.clamp(p, 0, 100))) * n);
    }

    expireTemps(now) {
      now = now || Date.now(); let changed = false;
      for (const [k, o] of Object.entries(this.state.orn)) if (o.t && o.x <= now) { delete this.state.orn[k]; changed = true; }
      return changed;
    }
    tempCount() { return Object.values(this.state.orn).filter(o => o.t).length; }

    _freeSlot(permanent) {
      const slots = this.cfg.ornaments.slots;
      const max = Math.min(slots.length, Math.round(slots.length * U.clamp(this.settings.appearance.ornamentDensity || 1, 0.2, 1)));
      const usable = slots.slice(0, Math.max(max, 1));
      const vis = this.visibleCount(this.progress);
      // 1) a slot not yet shown (a NEW ornament visibly appears)
      for (let i = vis; i < usable.length; i++) if (!this.state.orn[usable[i].id]) return usable[i].id;
      // 2) any unowned slot (takes over a community ornament; name is shown on it)
      for (const s of usable) if (!this.state.orn[s.id]) return s.id;
      // 3) permanent supporters may replace a temporary ornament
      if (permanent) for (const s of usable) { const o = this.state.orn[s.id]; if (o && o.t) return s.id; }
      return null;
    }
    _ownerSlot(name) {
      const n = name.toLowerCase();
      return Object.keys(this.state.orn).find(k => !this.state.orn[k].t && this.state.orn[k].o.toLowerCase() === n) || null;
    }
    _freeGiftSlot() {
      const gs = this.cfg.gifts.slots;
      const map = NS.Scene.progressMapper(this.settings);
      const nG = Math.round(U.curve(this.cfg.progression.giftCurve, map(U.clamp(this.progress, 0, 100))) * gs.length);
      for (let i = nG; i < gs.length; i++) if (!this.state.gifts[gs[i].id]) return gs[i].id;
      for (const s of gs) if (!this.state.gifts[s.id]) return s.id;
      return null;
    }

    /**
     * Apply one normalized event. Returns { actions, changed }.
     * Actions: {kind:'ornament',key,name,isNew} {kind:'gift',key,name} {kind:'thanks',name}
     *          {kind:'raid',name,amount} {kind:'sparkle'} {kind:'bigTip'} {kind:'milestone',m}
     */
    apply(ev) {
      const S = this.settings, P = S.points, pr = S.progression, st = this.state;
      const actions = [];
      if (!ev || !ev.type) return { actions, changed: false };
      if (ev.id) {
        if (st.ids.indexOf(ev.id) >= 0) return { actions, changed: false, duplicate: true };
        st.ids.push(ev.id); if (st.ids.length > MAX_IDS) st.ids.splice(0, st.ids.length - MAX_IDS);
      }
      const name = U.sanitizeName(ev.name) || 'Anonymous';
      const before = this.progress;
      let changed = !!ev.id;
      const addPts = (v) => { v = +v || 0; if (v) { st.pts = Math.max(0, st.pts + v); changed = true; } };
      const tierBonus = ev.tier === '3000' ? 2 : ev.tier === '2000' ? 1 : 0;

      const addOrnament = (temp, rankWanted) => {
        const slot = this._freeSlot(!temp);
        if (!slot) { actions.push({ kind: 'thanks', name }); return null; }
        const r = Math.min(this.unlocked, rankWanted);
        st.orn[slot] = { o: name, c: CATS[temp ? 0 : r], t: temp ? 1 : 0,
          x: temp ? Date.now() + (+pr.tempLifetimeSec || 600) * 1000 : 0, s: Date.now() };
        actions.push({ kind: 'ornament', key: slot, name, isNew: true });
        changed = true;
        return slot;
      };
      const upgradeOrAdd = (steps) => {
        const k = this._ownerSlot(name);
        if (k) {
          const o = st.orn[k];
          const nr = Math.min(this.unlocked, RANK[o.c] + Math.max(1, steps));
          if (nr > RANK[o.c]) { o.c = CATS[nr]; changed = true; }
          actions.push({ kind: 'ornament', key: k, name, isNew: false });
          return k;
        }
        return addOrnament(false, this.unlocked);
      };

      switch (ev.type) {
        case 'follow': {
          const h = shortHash(name);
          if (st.fol.indexOf(h) >= 0) break; // each viewer's follow counts once per campaign
          st.fol.push(h); if (st.fol.length > MAX_FOLLOWS) st.fol.splice(0, st.fol.length - MAX_FOLLOWS);
          addPts(P.follow);
          if (S.events.followOrnament && this.tempCount() < (+pr.maxTemp || 8)) addOrnament(true, 0);
          else actions.push({ kind: 'thanks', name });
          changed = true;
          break;
        }
        case 'sub': addPts(P.sub); if (this._ownerSlot(name)) upgradeOrAdd(1 + tierBonus); else addOrnament(false, this.unlocked + tierBonus); break;
        case 'resub': addPts(P.resub); upgradeOrAdd(1 + tierBonus); break;
        case 'giftsub': {
          const n = U.clamp(Math.floor(+ev.giftCount || 1), 1, 1000);
          addPts(P.giftSub * n);
          if (this.progress >= this.giftAt) actions.push({ kind: 'gift', name });
          else { st.qg.push(name); if (st.qg.length > 30) st.qg.shift(); actions.push({ kind: 'thanks', name }); }
          changed = true;
          break;
        }
        case 'tip': {
          const amt = Math.max(0, +ev.amount || 0);
          addPts(P.tipPerUnit * amt);
          if (amt >= (+S.events.minTipForOrnament || 0)) upgradeOrAdd(amt >= (+S.events.bigTip || 20) ? 2 : 1);
          else actions.push({ kind: 'thanks', name });
          if (amt >= (+S.events.bigTip || 20)) actions.push({ kind: 'bigTip' });
          break;
        }
        case 'cheer': {
          const bits = Math.max(0, +ev.amount || 0);
          addPts(P.bitsPer100 * bits / 100);
          if (bits >= (+S.events.minBitsForOrnament || 0)) upgradeOrAdd(bits >= 1000 ? 2 : 1);
          else actions.push({ kind: 'thanks', name });
          actions.push({ kind: 'sparkle' });
          break;
        }
        case 'bonus': addPts(+ev.amount || 0); break; // dashboard / manual adjustments only
        case 'raid': addPts(P.raidFlat + P.raidPerViewer * Math.max(0, +ev.amount || 0)); actions.push({ kind: 'raid', name, amount: ev.amount }); break;
        case 'chat': {
          const c = S.chat; if (!c.enabled) break;
          if (c.subOnly && !ev.isSubscriber) break;
          const now = Date.now(), cd = this.cooldowns, key = name.toLowerCase();
          if (cd._g && now - cd._g < c.globalCooldownSec * 1000) break;
          if (cd[key] && now - cd[key] < c.userCooldownSec * 1000) break;
          if (this.tempCount() >= (+pr.maxTemp || 8)) break;
          cd._g = now; cd[key] = now;
          addOrnament(true, 0);
          break;
        }
      }
      // gift system unlocked: release queued gifted-sub appearances first (priority)
      if (this.progress >= this.giftAt && st.qg.length) {
        const queued = st.qg.splice(0, st.qg.length).map(n => ({ kind: 'gift', name: n }));
        actions.unshift(...queued); changed = true;
      }
      for (const a of actions) if (a.kind === 'gift') {
        const slot = this._freeGiftSlot();
        if (slot) { st.gifts[slot] = { o: a.name }; a.key = slot; changed = true; }
      }
      // milestones: each fires once, several may fire from one event
      const after = this.progress;
      for (const m of (pr.milestones || [25, 50, 75, 100])) {
        if (after >= m && before < m && st.ms.indexOf(m) < 0) { st.ms.push(m); actions.push({ kind: 'milestone', m }); changed = true; }
        else if (after >= m && st.ms.indexOf(m) < 0) { st.ms.push(m); changed = true; } // e.g. lowered target: record silently
      }
      if (changed) st.rev++;
      return { actions, changed };
    }

    resetCampaign() { const r = this.state.rev + 1; this.state = Campaign.fresh(); this.state.rev = r; }
    resetDecorations() { const s = this.state; s.orn = {}; s.gifts = {}; s.qg = []; s.rev++; }

    live() {
      const o = {}, g = {};
      for (const [k, v] of Object.entries(this.state.orn)) o[k] = { owner: v.o, category: v.c, temp: !!v.t };
      for (const [k, v] of Object.entries(this.state.gifts)) g[k] = { owner: v.o };
      return { ornaments: o, gifts: g };
    }
    owners() { return Object.entries(this.state.orn).filter(([, v]) => !v.t).map(([k, v]) => ({ key: k, name: v.o })); }

    /* Export/import codes for "Export/Import saved progress" */
    exportCode() { return 'XTP1.' + NS.Codec.encode(this.state); }
    importCode(code) {
      const s = NS.Codec.decode(String(code || '').trim(), 'XTP1.');
      if (!Campaign.valid(s)) throw new Error('This is not a valid Christmas Tree progress code.');
      const rev = Math.max(this.state.rev, s.rev || 0) + 1;
      this.adopt(s); this.state.rev = rev;
    }
  }

  /* base64url(JSON) with a prefix; unicode-safe */
  NS.Codec = {
    encode(obj) {
      const json = JSON.stringify(obj);
      const bytes = new TextEncoder().encode(json);
      let bin = ''; for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    },
    decode(code, prefix) {
      if (prefix) { if (code.indexOf(prefix) !== 0) throw new Error('Unrecognized code.'); code = code.slice(prefix.length); }
      code = code.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
      while (code.length % 4) code += '=';
      const bin = atob(code); const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    }
  };

  NS.Campaign = Campaign;
  NS.localStore = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
})(window.XTree = window.XTree || {});


/* ---- src/configuration/layout-code.js ---- */
/* Compact, paste-able layout codes ("XTL1.…") produced by the Layout Designer
   and read by the widget's "Layout code" field. Only positions/scales are
   carried; artwork is never embedded. */
(function (NS) {
  'use strict';
  const r4 = (v) => Math.round(v * 10000) / 10000;
  const r2 = (v) => Math.round(v * 100) / 100;

  function encode(cfg) {
    const L = cfg.lighting;
    const data = {
      o: cfg.ornaments.slots.map(s => [r4(s.x), r4(s.y), r2(s.scale || 1), r2(s.rotation || 0)]),
      c: cfg.ornaments.candySlots.map(s => [r4(s.x), r4(s.y), r2(s.scale || 1), r2(s.rotation || 0)]),
      g: cfg.gifts.slots.map(s => [r4(s.x), r4(s.baseline), r2(s.scale), s.layer === 'back' ? 1 : 0]),
      s: { t: cfg.stars.tip.map(r4), w: cfg.stars.levels.map(l => r4(l.width)), a: cfg.stars.levels.map(l => [r2(l.anchor[0]), r2(l.anchor[1])]) },
      l: { wf: r2(L.widthFactor), dr: r4(L.droop), sp: r4(L.spacing), bp: r2(L.bandPull), co: r2(L.cableOpacity),
           bo: Object.fromEntries(Object.entries(L.bulbOverrides || {}).map(([k, v]) => [k, [r4(v[0]), r4(v[1])]])) }
    };
    return 'XTL1.' + NS.Codec.encode(data);
  }

  /* Returns a NEW cfg with the layout applied. Throws on invalid codes. */
  function apply(cfg, code) {
    const d = NS.Codec.decode(String(code).trim(), 'XTL1.');
    if (!d || !Array.isArray(d.o) || !Array.isArray(d.g)) throw new Error('Invalid layout code.');
    const out = NS.U.clone(cfg);
    const num = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi);
    d.o.forEach((a, i) => { const s = out.ornaments.slots[i]; if (s && num(a[0], -0.2, 1.2) && num(a[1], -0.2, 1.3)) { s.x = a[0]; s.y = a[1]; if (num(a[2], 0.3, 3)) s.scale = a[2]; if (num(a[3], -45, 45)) s.rotation = a[3]; } });
    (d.c || []).forEach((a, i) => { const s = out.ornaments.candySlots[i]; if (s && num(a[0], -0.2, 1.2) && num(a[1], -0.2, 1.3)) { s.x = a[0]; s.y = a[1]; if (num(a[2], 0.3, 3)) s.scale = a[2]; if (num(a[3], -45, 45)) s.rotation = a[3]; } });
    d.g.forEach((a, i) => { const s = out.gifts.slots[i]; if (s && num(a[0], -0.3, 1.3) && num(a[1], 0.5, 1.4)) { s.x = a[0]; s.baseline = a[1]; if (num(a[2], 0.3, 2)) s.scale = a[2]; s.layer = a[3] ? 'back' : 'front'; } });
    if (d.s) {
      if (Array.isArray(d.s.t) && num(d.s.t[0], -0.2, 1.2) && num(d.s.t[1], -0.3, 1)) out.stars.tip = d.s.t;
      (d.s.w || []).forEach((w, i) => { if (out.stars.levels[i] && num(w, 0.03, 0.6)) out.stars.levels[i].width = w; });
      (d.s.a || []).forEach((a, i) => { if (out.stars.levels[i] && Array.isArray(a) && num(a[0], 0, 1) && num(a[1], 0, 1)) out.stars.levels[i].anchor = a; });
    }
    if (d.l) {
      const L = out.lighting;
      if (num(d.l.wf, 0.3, 1.2)) L.widthFactor = d.l.wf;
      if (num(d.l.dr, 0, 0.2)) L.droop = d.l.dr;
      if (num(d.l.sp, 0.005, 0.2)) L.spacing = d.l.sp;
      if (num(d.l.bp, 0, 3)) L.bandPull = d.l.bp;
      if (num(d.l.co, 0, 1)) L.cableOpacity = d.l.co;
      if (d.l.bo && typeof d.l.bo === 'object') {
        L.bulbOverrides = {};
        for (const [k, v] of Object.entries(d.l.bo)) if (/^\d+$/.test(k) && Array.isArray(v) && num(v[0], -0.2, 1.2) && num(v[1], -0.2, 1.2)) L.bulbOverrides[k] = v;
      }
    }
    return out;
  }

  NS.LayoutCode = { encode, apply };
})(window.XTree = window.XTree || {});


/* ---- src/events/normalize-se.js ---- */
/* StreamElements payload → normalized events.
   Based on the documented onEventReceived listeners and fields
   (name, amount, message, gifted, sender, bulkGifted, isCommunityGift,
   playedAsCommunityGift; chat: data.displayName/nick/text/badges/tags/msgId).
   Fields NOT in the official docs (tier, _id, activityId, isTest) are read
   defensively when present and ignored when absent. */
(function (NS) {
  'use strict';
  const U = NS.U;

  function eventId(listener, e) {
    const id = e && (e._id || e.activityId || e.id);
    return id ? listener + ':' + id : null;
  }

  function isSubscriberChat(d) {
    const badges = Array.isArray(d.badges) ? d.badges.map(b => b && b.type) : [];
    const tags = d.tags || {};
    return badges.some(t => t === 'subscriber' || t === 'founder' || t === 'broadcaster' || t === 'moderator') ||
      tags.subscriber === '1' || tags.mod === '1' || /broadcaster|subscriber|founder/.test(String(tags.badges || ''));
  }

  /**
   * @param {object} detail obj.detail from onEventReceived
   * @param {object} settings streamer settings (for chat command)
   * @returns {Array} normalized events (may be empty)
   */
  function normalize(detail, settings) {
    if (!detail || !detail.listener) return [];
    const L = detail.listener, e = detail.event || {};
    const isTest = e.isTest === true || e.isMock === true;
    const base = { id: eventId(L, e), isTest };
    switch (L) {
      case 'follower-latest':
        return [Object.assign(base, { type: 'follow', name: e.name })];
      case 'subscriber-latest': {
        if (e.bulkGifted) // first event of a community gift: one entry for the whole bomb
          return [Object.assign(base, { type: 'giftsub', name: e.sender || e.name, giftCount: +e.amount || 1, tier: e.tier })];
        if (e.isCommunityGift || e.playedAsCommunityGift) return []; // individual recipients of a bomb already counted
        if (e.gifted) return [Object.assign(base, { type: 'giftsub', name: e.sender || 'Anonymous', giftCount: 1, tier: e.tier })];
        const months = +e.amount || 1;
        return [Object.assign(base, { type: months > 1 ? 'resub' : 'sub', name: e.name, amount: months, tier: e.tier ? String(e.tier) : '' })];
      }
      case 'tip-latest':
        return [Object.assign(base, { type: 'tip', name: e.name, amount: +e.amount || 0 })];
      case 'cheer-latest':
        return [Object.assign(base, { type: 'cheer', name: e.name, amount: +e.amount || 0 })];
      case 'raid-latest':
        return [Object.assign(base, { type: 'raid', name: e.name, amount: +e.amount || 0 })];
      case 'message': {
        const d = e.data || {};
        const text = String(d.text || '').trim();
        const cmd = String((settings && settings.chat && settings.chat.command) || '!ornament').trim().toLowerCase();
        if (!cmd || text.split(/\s+/)[0].toLowerCase() !== cmd) return [];
        return [{ id: d.msgId ? 'message:' + d.msgId : null, isTest, type: 'chat', name: d.displayName || d.nick, isSubscriber: isSubscriberChat(d) }];
      }
      default:
        return [];
    }
  }

  NS.SE = { normalize };
})(window.XTree = window.XTree || {});


/* ---- src/persistence/store.js ---- */
/* Storage adapters. The campaign only needs load() and save(state).
   SEStore uses the documented SE_API.store.get/set (whole-object writes;
   every set emits kvstore:update to all custom widgets). */
(function (NS) {
  'use strict';

  class SEStore {
    constructor(key) { this.key = key; this._t = null; this._pending = null; }
    load() {
      return new Promise((resolve) => {
        let done = false;
        const finish = (v) => { if (!done) { done = true; resolve(v || null); } };
        setTimeout(() => finish(null), 5000);
        try { Promise.resolve(window.SE_API.store.get(this.key)).then(finish, () => finish(null)); }
        catch (e) { finish(null); }
      });
    }
    /* debounced: many events in a burst (gift bombs, raids) produce one write */
    save(state, immediate) {
      this._pending = JSON.parse(JSON.stringify(state));
      clearTimeout(this._t);
      const write = () => {
        const v = this._pending; this._pending = null;
        if (!v) return;
        try { window.SE_API.store.set(this.key, v); } catch (e) { /* not available */ }
      };
      if (immediate) write(); else this._t = setTimeout(write, 800);
    }
    flush() { clearTimeout(this._t); if (this._pending) this.save(this._pending, true); }
    /* full key as reported in kvstore:update events */
    matches(k) { return k === this.key || k === 'customWidget.' + this.key; }
  }

  /* For the local preview / tests only. */
  class LocalStore {
    constructor(key) { this.key = key; }
    load() { return Promise.resolve(NS.localStore.get(this.key)); }
    save(state) { NS.localStore.set(this.key, state); }
    flush() {}
    matches(k) { return k === this.key; }
  }

  NS.SEStore = SEStore;
  NS.LocalStore = LocalStore;
})(window.XTree = window.XTree || {});


/* ---- streamelements/widget.js ---- */
/* StreamElements adapter: wires documented SE widget events to the core engine.
   In the production bundle (dist/streamelements/widget.js) the core files are
   concatenated above this file. */
(function () {
  'use strict';
  const X = window.XTree, U = X.U;
  let engine, campaign, store, settings, fd, cfg, isEditor = false;
  let preview = null, testCampaign = null, testTimer = null, nameTimer = null, ready = false, nameIdx = 0;
  const pendingEvents = [];

  const $ = (s) => document.querySelector(s);
  function adminMsg(text, code) {
    if (!isEditor) return;
    const box = $('#xt-admin'); if (!box) return;
    box.hidden = false;
    $('#xt-admin-text').textContent = text;
    const inp = $('#xt-admin-code');
    inp.hidden = !code; inp.value = code || '';
    if (code) { inp.focus(); inp.select(); }
  }

  function keyFrom(name) { return 'xmasTree' + (String(name || 'main').replace(/[^a-zA-Z0-9]/g, '').slice(0, 24) || 'main'); }

  function render(animate, from) {
    if (!engine) return;
    if (preview !== null) {
      engine.setPoints(Math.round(preview / 100 * campaign.target), campaign.target);
      engine.setProgress(preview, { demoOwners: true, animate });
      return;
    }
    const c = from || testCampaign || campaign;
    engine.setPoints(c.state.pts, c.target);
    engine.setProgress(c.progress, { live: c.live(), animate });
  }

  function runActions(actions) {
    let celebrated = false;
    for (const a of actions) {
      switch (a.kind) {
        case 'ornament': engine.showName(a.name, { type: 'orn', key: a.key }); break;
        case 'gift': if (a.key) engine.showName(a.name, { type: 'gift', key: a.key }); else engine.showFreeText(a.name, 0.5, 0.9); break;
        case 'thanks': engine.showFreeText(a.name, 0.5, 0.16); break;
        case 'raid': engine.showFreeText('Welcome, ' + U.sanitizeName(a.name) + ' & raiders!', 0.5, 0.34, 'raid'); engine.milestonePulse(); break;
        case 'sparkle': case 'bigTip': engine.milestonePulse(); break;
        case 'milestone':
          if (a.m >= 100) { if (!celebrated) { engine.celebrate(); celebrated = true; } }
          else engine.milestonePulse();
          break;
      }
    }
  }

  function handleEvent(ev) {
    // Emulated events: StreamElements marks most with isTest, but not all (an emulated
    // community gift arrives without it). Inside the editor every event is therefore a
    // test; the OBS browser source (not editor mode) is what counts real events, and the
    // editor picks up its saves through kvstore:update.
    if ((ev.isTest || isEditor) && !(fd.countTests === true)) return handleTest(ev);
    campaign.expireTemps();
    const res = campaign.apply(ev);
    if (res.duplicate) return;
    if (res.changed) store.save(campaign.state, res.actions.some(a => a.kind === 'milestone'));
    if (testCampaign) endTest(false);
    render(true);
    runActions(res.actions);
  }

  /* Emulated/test events animate on a throw-away copy, never touching saved progress. */
  function handleTest(ev) {
    if (!testCampaign) {
      testCampaign = new X.Campaign(cfg, () => settings);
      testCampaign.adopt(U.clone(campaign.state));
    }
    ev.id = null;
    const res = testCampaign.apply(ev);
    render(true, testCampaign);
    runActions(res.actions);
    clearTimeout(testTimer);
    testTimer = setTimeout(() => endTest(true), 25000);
  }
  function endTest(animate) { clearTimeout(testTimer); testCampaign = null; render(animate); }

  function testButton(kind) {
    const amount = +fd.testAmount || 0;
    const name = fd.testName || 'SnowyStar';
    const ev = { type: kind, name, amount, giftCount: amount || 1, tier: '1000', isTest: true, isSubscriber: true,
      id: null };
    if (kind === 'resub') ev.amount = Math.max(2, amount);
    if (kind === 'sub') ev.amount = 1;
    handleEvent(ev);
  }

  function management(kind) {
    if (kind === 'export') { store.flush(); adminMsg('Copy this progress code and keep it somewhere safe:', campaign.exportCode()); return; }
    if (kind === 'import') {
      try { campaign.importCode(fd.importCode); store.save(campaign.state, true); render(false); adminMsg('Progress imported. Clear the "Progress code to import" field now.'); }
      catch (e) { adminMsg('Import failed: ' + e.message); }
      return;
    }
    if (kind === 'resetDecor' || kind === 'resetCampaign') {
      if (fd.resetConfirm !== true) { adminMsg('Nothing was reset. Tick "I understand that reset permanently deletes progress" first, then press the reset button again.'); return; }
      if (kind === 'resetDecor') campaign.resetDecorations(); else campaign.resetCampaign();
      store.save(campaign.state, true); engine.labels.clear(); render(true);
      adminMsg(kind === 'resetDecor' ? 'Decorations reset (points kept). Untick the confirmation box now.' : 'Campaign reset. Untick the confirmation box now.');
    }
  }

  function startNameRotation() {
    clearInterval(nameTimer);
    const us = settings.usernames;
    if (!us.showExisting) return;
    nameTimer = setInterval(() => {
      if (preview !== null || testCampaign || engine.labels.busy) return;
      const owners = campaign.owners(); if (!owners.length) return;
      const o = owners[nameIdx++ % owners.length];
      engine.showName(o.name, { type: 'orn', key: o.key });
    }, Math.max(5, us.existingIntervalSec) * 1000);
  }

  window.addEventListener('onWidgetLoad', async function (obj) {
    fd = (obj.detail && obj.detail.fieldData) || {};
    settings = X.Fields.toSettings(fd);
    cfg = U.clone(X.CONFIG);
    if (cfg.overrides) cfg = U.deepMerge(cfg, cfg.overrides);
    let layoutError = null;
    if (String(fd.layoutCode || '').trim()) {
      try { cfg = X.LayoutCode.apply(cfg, fd.layoutCode); } catch (e) { layoutError = e.message; }
    }
    try { const st = await window.SE_API.getOverlayStatus(); isEditor = !!(st && st.isEditorMode); } catch (e) { isEditor = false; }

    const base = String(fd.assetBaseUrl || window.XTREE_ASSET_BASE || '').trim();
    engine = new X.Engine($('#tree'), { config: cfg, settings, assetBase: base && !/\/$/.test(base) ? base + '/' : base });
    campaign = new X.Campaign(cfg, () => settings);
    store = new X.SEStore(keyFrom(fd.campaignKey));
    window.xtree = { engine, campaign, store, get settings() { return settings; } };

    const [missing, saved] = await Promise.all([engine.init(), store.load()]);
    if (saved && !campaign.adopt(saved)) adminMsg('Saved progress could not be read and was left untouched. A new campaign is shown.');
    if (campaign.expireTemps()) store.save(campaign.state);

    if (isEditor && fd.previewProgress && fd.previewProgress !== 'off') {
      preview = U.clamp(parseFloat(fd.previewProgress) || 0, 0, 100);
      adminMsg('Stage preview ' + preview + '% — nothing is saved. Set "Preview a stage" to Off before going live.');
    }
    if (missing.length) adminMsg('Missing artwork (' + missing.length + '): ' + missing.slice(0, 3).join(', ') + (missing.length > 3 ? '…' : '') + '. Check the Artwork URL field.');
    if (layoutError) adminMsg('Layout code ignored: ' + layoutError + ' The default layout is shown.');
    render(false);
    ready = true;
    while (pendingEvents.length) onEvent(pendingEvents.shift());
    startNameRotation();
    setInterval(() => { if (campaign.expireTemps()) { store.save(campaign.state); render(true); } }, 30000);
  });

  function onEvent(detail) {
    const L = detail.listener;
    if (L === 'kvstore:update') {
      const d = detail.event && detail.event.data;
      if (d && store.matches(d.key) && d.value && X.Campaign.valid(d.value) && (d.value.rev || 0) > campaign.state.rev) {
        campaign.adopt(d.value); render(true);   // another instance (e.g. OBS vs. editor) saved newer progress
      }
      return;
    }
    // Buttons: documented as listener 'widget-button'; the live editor actually sends
    // listener 'event:test' with event.listener === 'widget-button' (observed Dec 2026).
    const isButton = L === 'widget-button' || (L === 'event:test' && detail.event && detail.event.listener === 'widget-button');
    if (isButton) {
      const f = detail.event && detail.event.field;
      const kind = (X.Fields.DEFAULTS[f] !== undefined && typeof X.Fields.DEFAULTS[f] === 'string') ? X.Fields.DEFAULTS[f] : null;
      if (!kind) return;
      if (f.indexOf('btnTest') === 0) testButton(kind); else management(kind);
      return;
    }
    const evs = X.SE.normalize(detail, settings);
    evs.forEach(handleEvent);
  }

  window.addEventListener('onEventReceived', function (obj) {
    const detail = obj && obj.detail; if (!detail) return;
    try {
      if (!ready) { if (pendingEvents.length < 200) pendingEvents.push(detail); }
      else onEvent(detail);
    } catch (e) { /* never break the overlay */ }
    try { if (window.SE_API && window.SE_API.resumeQueue) window.SE_API.resumeQueue(); } catch (e) { /* ignore */ }
  });
})();
