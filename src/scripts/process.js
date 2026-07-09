function updateProcessLine() {
  var svg = document.getElementById('processSvgLine');
  var path = document.getElementById('processSvgPath');
  if (!svg || !path) return;
  var icons = document.querySelectorAll('.process-step-icon');
  if (icons.length < 4) return;
  var sRect = svg.getBoundingClientRect();
  if (!sRect.width || !sRect.height) return;
  var vw = 1000, vh = 160;
  var pts = Array.from(icons).map(function(i) {
    var r = i.getBoundingClientRect();
    return {
      x: (r.left + r.width / 2 - sRect.left) / sRect.width * vw,
      y: (r.top + r.height / 2 - sRect.top) / sRect.height * vh
    };
  });
  var amps = [-65, 65, -65];
  var d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
  for (var i = 1; i < pts.length; i++) {
    var p = pts[i - 1], c = pts[i];
    var dx = c.x - p.x;
    var a = amps[i - 1];
    d += ' C ' + (p.x + dx * 0.4).toFixed(1) + ' ' + (p.y + a).toFixed(1) + ', ' +
         (p.x + dx * 0.6).toFixed(1) + ' ' + (c.y + a).toFixed(1) + ', ' +
         c.x.toFixed(1) + ' ' + c.y.toFixed(1);
  }
  path.setAttribute('d', d);
}
window.addEventListener('load', updateProcessLine);
window.addEventListener('resize', updateProcessLine);
window.addEventListener('orientationchange', function() { setTimeout(updateProcessLine, 300); });
setTimeout(updateProcessLine, 500);
