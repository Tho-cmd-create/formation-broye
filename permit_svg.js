/* Schémas neutres des cas pratiques permittage (aucune parcelle réelle).
   Parcelle verte = autorisée, rouge = refus, blanche = non impactée ;
   point jaune = capteur, point rouge = source. */
window.APP = window.APP || {};
(function () {
  var G = "#bfe3c0", R = "#f2b1ab", W = "#f7f8f8", Y = "#fff2a8", RD = "#cfd6da", B = "#8d99a3";
  function poly(p, f) { return '<polygon points="' + p + '" fill="' + f + '" stroke="#4b5963" stroke-width="1.5"/>'; }
  function dots(a, c) { return a.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + c + '" stroke="#333" stroke-width="1"/>'; }).join(""); }
  function rcv(a) { return dots(a, "#ffd500"); }
  function src(a) { return dots(a, "#e02b20"); }
  function house(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + (w || 34) + '" height="' + (h || 26) + '" fill="' + B + '" stroke="#333"/>'; }
  function svg(inner) { return '<svg viewBox="0 0 320 200" role="img" style="display:block;width:100%;height:auto;background:#fff">' + inner + "</svg>"; }
  APP.PSVG = {
    refus: svg(poly("0,0 320,0 320,78 0,78", R) + poly("0,122 320,122 320,200 0,200", R) + poly("0,78 320,78 320,122 0,122", G) +
      '<line x1="0" y1="100" x2="320" y2="100" stroke="#fff" stroke-width="2" stroke-dasharray="12 9"/>' + house(230, 22) +
      src([[30, 92], [90, 92], [150, 92], [210, 92], [270, 92]]) + rcv([[55, 115], [115, 115], [175, 115], [235, 115], [295, 115]])),
    limite: svg(poly("0,0 170,0 170,200 0,200", G) + poly("170,0 320,0 320,200 170,200", W) + house(225, 80) +
      rcv([[170, 25], [164, 65], [172, 105], [160, 145], [176, 182]])),
    grande: svg(poly("8,8 312,8 312,192 8,192", G) + '<polygon points="8,8 150,8 120,192 8,192" fill="' + Y + '" opacity=".55"/><polygon points="215,8 312,8 312,192 190,192" fill="#8cc98e" opacity=".7"/>' +
      '<path d="M150 8L120 192M215 8L190 192" stroke="#4b5963" stroke-dasharray="5 5" fill="none"/>' +
      rcv([[40, 40], [75, 55], [110, 70], [145, 85], [180, 100], [215, 115], [250, 130], [285, 145]]) + src([[40, 170], [80, 165], [120, 160], [160, 155], [200, 165], [240, 172]])),
    regie: svg(poly("10,30 90,30 90,130 10,130", G) + poly("90,30 170,30 170,130 90,130", G) + poly("170,30 250,30 250,130 170,130", G) + poly("250,30 312,30 312,130 250,130", W) +
      house(28, 50, 44, 34) + house(108, 50, 44, 34) + house(188, 50, 44, 34) + house(264, 60) + '<rect x="0" y="140" width="320" height="36" fill="' + RD + '"/>' +
      rcv([[30, 120], [70, 120], [110, 120], [150, 120], [190, 120], [230, 120]]) + '<path d="M50 24V12H210V24M130 24V12" stroke="#7a6fbf" stroke-width="3" fill="none"/>'),
    jardin: svg(poly("8,20 200,20 200,185 8,185", G) + poly("200,20 312,20 312,185 200,185", Y) + house(35, 38, 110, 44) + house(232, 40, 46, 34) +
      rcv([[40, 140], [90, 150], [140, 140], [255, 140]]) + '<circle cx="180" cy="55" r="10" fill="#5d9c62"/><circle cx="178" cy="165" r="10" fill="#5d9c62"/><line x1="200" y1="20" x2="200" y2="185" stroke="#4b5963" stroke-width="4"/>'),
    passage: svg(poly("0,0 200,0 200,200 0,200", "#e3d3f7") + poly("200,0 320,0 320,200 200,200", G) + '<path d="M0 110H320" stroke="' + RD + '" stroke-width="22"/><path d="M0 110H320" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>' +
      '<path d="M30 110h110" stroke="#222" stroke-width="3"/><path d="M140 103l14 7-14 7z" fill="#222"/>' + src([[225, 110], [262, 110], [300, 110]]) + rcv([[225, 60], [262, 50], [300, 40]]))
  };
})();
