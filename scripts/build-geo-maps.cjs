// Předpočítá SVG mapy německy mluvících zemí -> public/js/data/geo-maps.js
const fs = require('fs');
const topo = require('topojson-client');
const d3 = require('d3-geo');
const w10 = require('world-atlas/countries-10m.json');
const C10 = topo.feature(w10, w10.objects.countries).features;
const w50 = require('world-atlas/countries-50m.json');
const C50 = topo.feature(w50, w50.objects.countries).features;
const rivers = require('./rivers.json').features.filter(f => f.geometry);
const lakes = require('./lakes.json').features.filter(f => f.geometry);
const vm = require('vm');
const gctx = { console }; gctx.window = gctx; vm.createContext(gctx);
vm.runInContext(fs.readFileSync('/home/user/langfanatic/public/js/data/zemepis.js', 'utf8'), gctx);
const normR = n => n.replace(/^Kanton /, '').replace(/^Freie Hansestadt /, '').replace(/ \(.*\)$/, '').trim();
const REG_INFO = {};
for (const c of gctx.GEO.countries) for (const [de, cz, cap] of c.regions || []) REG_INFO[normR(de)] = { de: normR(de), cz, cap };
const { topology } = require('topojson-server');
const simp = require('topojson-simplify');
const adm = require('./adm1.json').features.filter(f => ['DE', 'AT', 'CH'].includes(f.properties.iso_a2))
  .map(f => ({ type: 'Feature', properties: { cc: f.properties.iso_a2, key: normR(f.properties.name_de || f.properties.name) }, geometry: f.geometry }));
let admTopo = simp.presimplify(topology({ a: { type: 'FeatureCollection', features: adm } }));
admTopo = simp.simplify(admTopo, simp.quantile(admTopo, 0.2));
const ADM = topo.feature(admTopo, admTopo.objects.a).features;
const CC = { nemecko: 'DE', rakousko: 'AT', svycarsko: 'CH' };
const regionsFor = (cc, path) => ADM.filter(f => f.properties.cc === cc).map(f => {
  const info = REG_INFO[f.properties.key]; if (!info) console.log('NO INFO', f.properties.key);
  const d = path(f); const c = path.centroid(f); const [[a, b], [e, g]] = path.bounds(f);
  return { de: info ? info.de : f.properties.key, cz: info ? info.cz : f.properties.key, cap: info ? info.cap : '', fact: REGION_FACTS[f.properties.key] || '', b: [a, b, e, g].map(v => Math.round(v)), d, lx: Math.round(c[0] * 10) / 10, ly: Math.round(c[1] * 10) / 10, size: Math.round(Math.min(e - a, g - b)) };
});

const NAMES = { // ISO numeric -> [německy, česky]
  276: ['Deutschland', 'Německo'], 40: ['Österreich', 'Rakousko'], 756: ['die Schweiz', 'Švýcarsko'], 438: ['Liechtenstein', 'Lichtenštejnsko'],
  442: ['Luxemburg', 'Lucembursko'], 203: ['Tschechien', 'Česko'], 616: ['Polen', 'Polsko'], 250: ['Frankreich', 'Francie'],
  56: ['Belgien', 'Belgie'], 528: ['die Niederlande', 'Nizozemsko'], 208: ['Dänemark', 'Dánsko'], 380: ['Italien', 'Itálie'],
  703: ['die Slowakei', 'Slovensko'], 348: ['Ungarn', 'Maďarsko'], 705: ['Slowenien', 'Slovinsko'], 191: ['Kroatien', 'Chorvatsko'],
  826: ['Großbritannien', 'Velká Británie'], 752: ['Schweden', 'Švédsko'], 804: ['die Ukraine', 'Ukrajina'], 40.1: null,
};
const RIV = { Danube: 'Donau', Donau: 'Donau', Rhine: 'Rhein', Rhein: 'Rhein', Rhin: 'Rhein', Elbe: 'Elbe', Main: 'Main', Mosel: 'Mosel',
  Oder: 'Oder', Weser: 'Weser', Inn: 'Inn', Drau: 'Drau', Mur: 'Mur', Vltava: 'Moldau', Ems: 'Ems', Morava: 'March', 'Rhône': 'Rhone', Rhne: 'Rhone', Ticino: 'Tessin' };
const RIV_CZ = { Donau: 'Dunaj', Rhein: 'Rýn', Elbe: 'Labe', Main: 'Mohan', Mosel: 'Mosela', Oder: 'Odra', Weser: 'Vezera', Inn: 'Inn', Drau: 'Dráva', Mur: 'Mura', Moldau: 'Vltava', Ems: 'Emže', March: 'Morava', Rhone: 'Rhôna', Tessin: 'Ticino' };
const LAKE_DE = { Bodensee: ['Bodensee', 'Bodamské jezero'], 'Lake Geneva': ['Genfersee', 'Ženevské jezero'], 'Müritz': ['Müritz', 'Müritz'],
  'Schweriner See': ['Schweriner See', 'Zvěřínské jezero'], 'Lake Balaton': ['Plattensee', 'Balaton'], 'Lago di Garda': ['Gardasee', 'Lago di Garda'], 'Lago di Como': ['Comer See', 'Lago di Como'] };

// [de, cz, lon, lat, typ (cap = hlavní město), zajímavost]
const CITIES = {
  nemecko: [
    ['Berlin', 'Berlín', 13.405, 52.52, 'cap', 'Hlavní město. Stojí tu Braniborská brána a kousky Berlínské zdi.'],
    ['Hamburg', 'Hamburk', 9.99, 53.55, '', 'Obrovský přístav. Lodě sem připlouvají z celého světa.'],
    ['München', 'Mnichov', 11.58, 48.14, '', 'Město Oktoberfestu a fotbalového Bayernu.'],
    ['Köln', 'Kolín nad Rýnem', 6.96, 50.94, '', 'Má obří katedrálu se dvěma věžemi vysokými 157 metrů.'],
    ['Frankfurt', 'Frankfurt nad Mohanem', 8.68, 50.11, '', 'Mrakodrapy, banky a největší letiště v Německu.'],
    ['Stuttgart', 'Stuttgart', 9.18, 48.78, '', 'Vyrábí se tu auta Mercedes a Porsche.'],
    ['Dresden', 'Drážďany', 13.74, 51.05, '', 'Krásné město na Labi, kousek od českých hranic.'],
    ['Leipzig', 'Lipsko', 12.37, 51.34, '', 'Tady žil skladatel Bach.'],
    ['Bremen', 'Brémy', 8.8, 53.08, '', 'Pohádka o brémských muzikantech: osel, pes, kočka a kohout.'],
    ['Nürnberg', 'Norimberk', 11.08, 49.45, '', 'Slavný vánoční trh a perníčky.'],
  ],
  rakousko: [
    ['Wien', 'Vídeň', 16.37, 48.21, 'cap', 'Hlavní město. Zámek Schönbrunn, obří ruské kolo a sachrův dort.'],
    ['Salzburg', 'Salcburk', 13.04, 47.8, '', 'Tady se narodil Mozart.'],
    ['Innsbruck', 'Innsbruck', 11.4, 47.27, '', 'Město v horách. Dvakrát tu byly zimní olympijské hry.'],
    ['Graz', 'Štýrský Hradec', 15.44, 47.07, '', 'Druhé největší město Rakouska.'],
    ['Linz', 'Linec', 14.29, 48.31, '', 'Leží na Dunaji. Je to kousek od jižních Čech.'],
    ['Klagenfurt', 'Klagenfurt', 14.31, 46.62, '', 'Leží u jezera Wörthersee, kde se v létě koupe.'],
    ['Hallstatt', 'Hallstatt', 13.65, 47.56, '', 'Malinká vesnička u jezera. Lidé ji fotí z celého světa.'],
  ],
  svycarsko: [
    ['Bern', 'Bern', 7.45, 46.95, 'cap', 'Hlavní město. Ve znaku má medvěda a medvědi tu opravdu žijí.'],
    ['Zürich', 'Curych', 8.54, 47.37, '', 'Největší město Švýcarska, leží u jezera.'],
    ['Genf', 'Ženeva', 6.14, 46.2, '', 'Má obří vodotrysk vysoký 140 metrů.'],
    ['Basel', 'Basilej', 7.59, 47.56, '', 'Leží na Rýnu, kde se stýkají tři země.'],
    ['Luzern', 'Lucern', 8.31, 47.05, '', 'Má starý dřevěný most s obrázky.'],
    ['Lugano', 'Lugano', 8.95, 46.0, '', 'Na jihu, kde se mluví italsky.'],
    ['Zermatt', 'Zermatt', 7.75, 46.02, '', 'Pod horou Matterhorn. Auta sem nesmí.'],
  ],
  lichtenstejnsko: [
    ['Vaduz', 'Vaduz', 9.52, 47.14, 'cap', 'Hlavní město. Nad ním je hrad, kde bydlí kníže.'],
    ['Schaan', 'Schaan', 9.51, 47.17, '', 'Největší obec země.'],
    ['Balzers', 'Balzers', 9.5, 47.07, '', 'Má hrad Gutenberg na skále.'],
    ['Malbun', 'Malbun', 9.61, 47.1, '', 'Lyžařské středisko v horách.'],
    ['Eschen', 'Eschen', 9.52, 47.21, '', 'Obec na severu země.'],
  ],
  lucembursko: [
    ['Luxemburg', 'Lucemburk', 6.13, 49.61, 'cap', 'Hlavní město na skalách nad údolím. Sídlí tu soudy EU.'],
    ['Esch an der Alzette', 'Esch', 5.98, 49.5, '', 'Druhé největší město, dřív tu byly železárny.'],
    ['Vianden', 'Vianden', 6.21, 49.93, '', 'Pohádkový hrad na kopci.'],
    ['Echternach', 'Echternach', 6.42, 49.81, '', 'Nejstarší město Lucemburska.'],
    ['Schengen', 'Schengen', 6.37, 49.47, '', 'Vesnička, podle které se jmenuje Schengen: cestování bez hraničních kontrol.'],
  ],
  overview: [
    ['Berlin', 'Berlín', 13.405, 52.52, 'cap', 'Hlavní město Německa.'],
    ['Wien', 'Vídeň', 16.37, 48.21, 'cap', 'Hlavní město Rakouska.'],
    ['Bern', 'Bern', 7.45, 46.95, 'cap', 'Hlavní město Švýcarska.'],
    ['Vaduz', 'Vaduz', 9.52, 47.14, 'cap', 'Hlavní město Lichtenštejnska.'],
    ['Luxemburg', 'Lucemburk', 6.13, 49.61, 'cap', 'Hlavní město Lucemburska.'],
    ['Prag', 'Praha', 14.42, 50.08, 'home', 'Tady jsme my! Praha se německy řekne Prag.'],
  ],
};
const FOCUS = { nemecko: [276], rakousko: [40], svycarsko: [756], lichtenstejnsko: [438], lucembursko: [442], overview: [276, 40, 756, 438, 442] };
const SLUG = { 276: 'nemecko', 40: 'rakousko', 756: 'svycarsko', 438: 'lichtenstejnsko', 442: 'lucembursko' };
const BOX = { // [západ, jih, východ, sever]
  overview: [3.2, 45.4, 19.2, 55.3], nemecko: [4.8, 46.9, 16.0, 55.2], rakousko: [9.0, 46.0, 17.6, 49.4],
  svycarsko: [5.6, 45.6, 10.8, 48.0], lichtenstejnsko: [9.35, 47.0, 9.72, 47.3], lucembursko: [5.55, 49.38, 6.65, 50.22],
};
const { CITY_DB, REGION_FACTS } = require('./geo-cities.cjs');
const cityObj = (proj, [de, cz, lon, lat, tier, state, pop, fact, sights]) => { const [x, y] = proj([lon, lat]);
  return { de, cz, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, type: tier === 0 ? 'cap' : '', tier, state, stateCz: state && REG_INFO[state] ? REG_INFO[state].cz : '', pop, fact, sights }; };
const citiesFor = (key, proj) => key === 'overview'
  ? [...Object.values(CITY_DB).map(l => cityObj(proj, l[0])), { ...cityObj(proj, ['Prag', 'Praha', 14.42, 50.08, 1, '', 1384, 'Tady jsme my! Praha se německy řekne Prag.', []]), type: 'home' }]
  : CITY_DB[key].map(c => cityObj(proj, c));
const W = 800;
const out = {};
for (const [key, box] of Object.entries(BOX)) {
  const bfeat = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[box[0], box[1]], [box[0], box[3]], [box[2], box[3]], [box[2], box[1]], [box[0], box[1]]]] } };
  const proj = d3.geoMercator().fitWidth(W, bfeat);
  const [[, y0], [, y1]] = d3.geoPath(proj).bounds(bfeat);
  const H = Math.round(y1 - y0);
  proj.translate([proj.translate()[0], proj.translate()[1] - y0]).clipExtent([[-20, -20], [W + 20, H + 20]]);
  const small = key === 'lichtenstejnsko' || key === 'lucembursko';
  const path = d3.geoPath(proj).digits(small ? 1 : 1);
  const inBox = f => { const [[a, b], [c, d]] = d3.geoBounds(f); return !(c < box[0] - 1 || a > box[2] + 1 || d < box[1] - 1 || b > box[3] + 1); };
  const countries = [];
  for (const f of (key === 'overview' || key === 'nemecko' ? C50 : C10)) {
    const id = Number(f.id); if (!NAMES[id] || !inBox(f)) continue;
    const d = path(f); if (!d) continue;
    const c = path.centroid(f);
    countries.push({ id: SLUG[id] || '', de: NAMES[id][0], cz: NAMES[id][1], focus: FOCUS[key].includes(id), home: id === 203, d, lx: Math.round(c[0]), ly: Math.round(c[1]) });
  }
  const riv = {};
  for (const f of rivers) {
    const de = RIV[f.properties.name]; if (!de || !inBox(f)) continue;
    const d = path(f); if (!d) continue;
    (riv[de] = riv[de] || []).push(d);
  }
  const rv = Object.entries(riv).map(([de, ds]) => ({ de, cz: RIV_CZ[de], d: ds.join('') }));
  const lk = [];
  for (const f of lakes) {
    const n = f.properties.name; if (!inBox(f)) continue;
    const d = path(f); if (!d || d.length < 40) continue;
    const c = path.centroid(f);
    lk.push({ de: (LAKE_DE[n] || [])[0] || '', cz: (LAKE_DE[n] || [])[1] || '', d, lx: Math.round(c[0]), ly: Math.round(c[1]) });
  }
  const cities = citiesFor(key, proj);
  out[key] = { w: W, h: H, countries, rivers: rv, lakes: lk, cities, regions: CC[key] ? regionsFor(CC[key], path) : [] };
  if (key === 'overview') {
    out[key].zoom = {};
    for (const f of (C50)) {
      const id = Number(f.id); if (!SLUG[id]) continue;
      const [[x0, y0], [x1, y1]] = d3.geoPath(proj).bounds(f);
      const sl = SLUG[id];
      out[key].zoom[sl] = { regions: CC[sl] ? regionsFor(CC[sl], d3.geoPath(proj).digits(1)) : [], box: [x0, y0, x1, y1].map(v => Math.round(v * 10) / 10),
        cities: citiesFor(sl, proj) };
    }
  }
  console.log(key, H, countries.length, rv.map(r => r.de).join(','), lk.length, JSON.stringify(out[key]).length);
}
fs.writeFileSync('/home/user/langfanatic/public/js/data/geo-maps.js', '/* Mapy německy mluvících zemí (Natural Earth, public domain), předpočítané do SVG. Generuje /tmp/geo/build.js */\nwindow.GEO_MAPS=' + JSON.stringify(out) + ';\n');
