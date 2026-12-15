// Předpočítá mapu České republiky s kraji pro admin „Odkud lidi chodí na web“ -> public/js/czmap.js
// Spuštění: node scripts/build-cz-map.cjs <ne_10m_admin_1_states_provinces.geojson>
// (Natural Earth admin-1: https://github.com/nvkelso/natural-earth-vector/tree/master/geojson)
const fs = require('fs');
const path = require('path');
const topo = require('topojson-client');
const { topology } = require('topojson-server');
const simp = require('topojson-simplify');
const d3 = require('d3-geo');

const src = process.argv[2] || path.join(__dirname, 'adm1.json');
const KRAJ = { Prague: 'Praha' };
const kraje = JSON.parse(fs.readFileSync(src, 'utf8')).features.filter(f => f.properties.iso_a2 === 'CZ')
  .map(f => ({ type: 'Feature', properties: { name: KRAJ[f.properties.name] || f.properties.name }, geometry: f.geometry }));
if (kraje.length !== 14) throw new Error('Čekám 14 krajů, našel jsem ' + kraje.length);

let t = simp.presimplify(topology({ k: { type: 'FeatureCollection', features: kraje } }));
t = simp.simplify(t, simp.quantile(t, 0.35));
const K = topo.feature(t, t.objects.k).features;
const border = topo.merge(t, t.objects.k.geometries);
const inner = topo.mesh(t, t.objects.k, (a, b) => a !== b);

const W = 1000, PAD = 14;
const proj = d3.geoMercator().fitWidth(W - 2 * PAD, border);
const [[, y0], [, y1]] = d3.geoPath(proj).bounds(border);
const H = Math.ceil(y1 - y0 + 2 * PAD);
proj.translate([proj.translate()[0] + PAD, proj.translate()[1] - y0 + PAD]);
const round = s => s.replace(/(\d+\.\d)\d+/g, '$1');
const P = d3.geoPath(proj);
const [l0, b1] = proj.invert([0, 0]), [l1, b0] = proj.invert([W, H]);
const out = {
  w: W, h: H, l0: +l0.toFixed(5), l1: +l1.toFixed(5), b0: +b0.toFixed(5), b1: +b1.toFixed(5),
  d: round(P(border)), mesh: round(P(inner)),
  kraje: K.filter(f => f.properties.name !== 'Praha').map(f => { const [x, y] = P.centroid(f), dy = f.properties.name === 'Středočeský' ? 55 : 0; return { n: f.properties.name, x: Math.round(x), y: Math.round(y + dy) }; }),
};
fs.writeFileSync(path.join(__dirname, '..', 'public', 'js', 'czmap.js'),
  '/* Mapa Česka s kraji pro admin statistiky (Natural Earth, Mercator). Generuje scripts/build-cz-map.cjs. */\nwindow.LF_CZMAP=' + JSON.stringify(out) + ';\n');
console.log('czmap.js', W + '×' + H, (P(border).length / 1024).toFixed(0) + ' kB');
