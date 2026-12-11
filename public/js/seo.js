/* Titulky a popisy stránek pro vyhledávače.
   Používá je aplikace (document.title při přechodu) i skript scripts/build-pages.mjs,
   který z nich generuje statické HTML stránky. */
window.LF_SEO = (() => {
  const SITE = 'https://langfanatic.eu';
  const BRAND = 'LangFanatic';
  const cut = (s, n = 158) => { s = String(s).replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; s = s.slice(0, n - 1); return s.slice(0, s.lastIndexOf(' ')).replace(/[,;:–-]+$/, '') + '…'; };
  const lower1 = s => s.charAt(0).toLowerCase() + s.slice(1);
  const strip = html => String(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, '').replace(/\s+/g, ' ').trim();
  const LEVEL_NAME = { A1: 'pro začátečníky', A2: 'pro mírně pokročilé', B1: 'pro středně pokročilé', B2: 'pro pokročilé' };

  function meta(parts) {
    const LF = window.LF, GEO = window.GEO, TOPICS = window.GEO_TOPICS || [];
    const [page, a, b] = parts || [];
    const path = '/' + (parts || []).join('/');
    const r = (title, description, extra = {}) => ({ title, description: cut(description), url: SITE + (path === '/' ? '/' : path), ...extra });
    const words = LF.vocab.reduce((n, t) => n + t.words.length, 0);

    if (!page) return r('LangFanatic – němčina online zdarma od A1 do B2 | gramatika, slovíčka, cvičení',
      `Nauč se německy online zdarma, od A1 do B2. Gramatika vysvětlená česky, přes ${Math.floor(words / 100) * 100} slovíček s výslovností, dialogy ze života, zeměpis, cvičení a doučování 1 na 1.`);

    if (page === 'gramatika' && !a) return r(`Německá gramatika A1–B2 česky – ${LF.grammar.length} témat s cvičeními | ${BRAND}`,
      `Německá gramatika vysvětlená česky: členy, pády, časování, perfektum, préteritum, vedlejší věty, pasivum, konjunktiv. ${LF.grammar.length} témat s tabulkami, příklady a cvičeními zdarma.`);
    if (page === 'gramatika') {
      const t = LF.grammar.find(x => x.id === a); if (!t) return null;
      return r(`${t.title} – německá gramatika ${t.level} | ${BRAND}`,
        `${t.summary} ${cut(strip(t.html), 90)} Výklad česky s tabulkami a ${t.exercises.length} cvičeními zdarma.`,
        { h1: t.title, level: t.level, kind: 'Gramatika' });
    }

    if (page === 'slovicka' && !a) return r(`Německá slovíčka podle témat A1–B2 – ${words} slov s výslovností | ${BRAND}`,
      `Německá slovíčka podle témat: jídlo, rodina, bydlení, práce, cestování, zdraví a další. ${words} slov se členy, množným číslem, příklady a výslovností. Kartičky a kvízy zdarma.`);
    if (page === 'slovicka' && !b) {
      const t = LF.vocab.find(x => x.id === a); if (!t) return null;
      const ex = t.words.slice(0, 5).map(w => `${w.de} (${w.cz})`).join(', ');
      return r(`Slovíčka němčina: ${t.title} (${t.level}) | ${BRAND}`,
        `Německá slovíčka – ${lower1(t.title)}, úroveň ${t.level}: ${ex} a dalších ${Math.max(t.words.length - 5, 0)}. Se členy, příklady a výslovností, kartičky a kvíz zdarma.`,
        { h1: t.title, level: t.level, kind: 'Slovíčka' });
    }

    if (page === 'situace' && !a) return r(`Němčina pro běžné situace – dialogy a fráze s překladem | ${BRAND}`,
      `Německé dialogy ze života s překladem a výslovností: v kavárně, v restauraci, u lékaře, na úřadě, v obchodě, na nádraží. Užitečné fráze a cvičení zdarma.`);
    if (page === 'situace') {
      const t = (LF.situations || []).find(x => x.id === a); if (!t) return null;
      return r(`${t.title} německy – dialog a fráze (${t.level}) | ${BRAND}`,
        `${t.title} německy: ${lower1(t.summary.replace(/\.$/, ''))}. Dialog s českým překladem a výslovností, ${t.phrases.length} užitečných frází a cvičení. Úroveň ${t.level}.`,
        { h1: t.title, level: t.level, kind: 'Situace' });
    }

    if (page === 'zemepis' && !a) return r(`Zeměpis a reálie německy mluvících zemí – Německo, Rakousko, Švýcarsko | ${BRAND}`,
      `Reálie pro výuku němčiny: Německo, Rakousko, Švýcarsko, Lichtenštejnsko a Lucembursko. Spolkové země, města, řeky, svátky, historie a rozdíly v jazyce. S kvízem.`);
    if (page === 'zemepis' && a === 't') {
      const t = TOPICS.find(x => x.id === b); if (!t) return null;
      return r(`${t.title} – reálie německy mluvících zemí | ${BRAND}`, `${t.title}: ${t.summary} Reálie pro výuku němčiny česky, s výslovností a kvízem.`, { h1: t.title, kind: 'Zeměpis' });
    }
    if (page === 'zemepis' && a !== 'kviz') {
      const c = GEO.countries.find(x => x.id === a); if (!c) return null;
      return r(`${c.cz} (${c.de}) – zeměpis a reálie pro němčinu | ${BRAND}`,
        `${c.cz} německy: ${c.official}, hlavní město ${c.capital}. ${c.regionsTitle}, důležitá města, řeky, hory a zajímavosti s výslovností. Reálie pro maturitu i výuku.`,
        { h1: c.cz, kind: 'Zeměpis' });
    }

    if (page === 'slovesa') return r(`Tabulka německých sloves: préteritum a perfektum | ${BRAND}`,
      `Přehled ${LF.verbs.length} nejdůležitějších německých sloves: přítomný čas, préteritum a perfektum. Nepravidelná slovesa zvýrazněná, s výslovností a českým významem.`);
    if (page === 'cviceni' && !a) return r(`Cvičení z němčiny online zdarma – testy, der/die/das, slovesa | ${BRAND}`,
      `Procvičování němčiny online zdarma: souhrnné testy A1–B2, trenažér členů der/die/das, časování sloves, préteritum a perfektum nepravidelných sloves a mix slovíček.`);
    if (page === 'testy' && !a) return r(`Didaktické testy z němčiny online – jako u maturity, A1–B2 | ${BRAND}`,
      `Didaktické testy z němčiny zdarma: poslech, čtení s porozuměním, doplňování a gramatika. ${(LF.tests || []).length} testů od A1 do B2 s časomírou, vyhodnocením a vysvětlením.`);
    if (page === 'testy') {
      const t = (LF.tests || []).find(x => x.id === a); if (!t) return null;
      return r(`Test z němčiny ${t.level}: ${t.title} – didaktický test online | ${BRAND}`,
        `Didaktický test z němčiny ${t.level} (${t.title}): ${t.parts.map(p => (p.title || '').toLowerCase()).filter(Boolean).join(', ')}. ${t.minutes} minut, vyhodnocení a vysvětlení chyb zdarma.`,
        { h1: t.title, level: t.level, kind: 'Test' });
    }
    if (page === 'materialy') return r(`Pracovní listy a učebnice němčiny ke stažení zdarma (PDF) | ${BRAND}`,
      `Pracovní listy z němčiny v PDF ke stažení zdarma: ke každému tématu gramatiky a slovíček cvičení s klíčem, didaktické testy a učebnice A1, A2, B1 a B2.`);
    if (page === 'test-urovne') return r(`Rozřazovací test z němčiny zdarma – zjisti svou úroveň A1–B2 | ${BRAND}`,
      `Online rozřazovací test z němčiny zdarma: za 5 až 10 minut zjistíš, jestli jsi na úrovni A1, A2, B1 nebo B2, a hned se můžeš začít učit na své úrovni.`);
    if (page === 'hry' && !a) return r(`Hry na učení němčiny zdarma – pexeso, der/die/das, přesmyčky | ${BRAND}`,
      `Němčina hrou: pexeso se slovíčky, členová smršť der/die/das na čas, přesmyčky a kvíz pravda/lež. Zdarma, od A1 do B2.`);
    if (page === 'nemcina' && !a) return r(`Jak se učit němčinu – aplikace, weby zdarma, maturita i práce | ${BRAND}`,
      `Jak se naučit německy: srovnání aplikací jako Duolingo a webů zdarma, plán od nuly do B1, příprava na maturitu a němčina pro práci v Německu.`);
    if (page === 'nemcina') {
      const t = (LF.articles || []).find(x => x.id === a); if (!t) return null;
      return r(`${t.title} | ${BRAND}`, t.desc, { h1: t.title });
    }
    if (page === 'diskuze') return r(`Diskuze o němčině – otázky, tipy a parťáci na učení | ${BRAND}`,
      `Veřejná diskuze pro všechny, kdo se učí německy. Zeptej se na gramatiku, nech si opravit větu, poraď ostatním nebo si najdi parťáka na učení.`);
    if (page === 'o-projektu') return r(`O projektu – proč vznikl LangFanatic | ${BRAND}`,
      `LangFanatic vznikl, aby studentům pomohl němčině skutečně rozumět. Gramatika vysvětlená česky, souvislosti místo biflování a cvičení zdarma.`);
    if (page === 'kalendar' && !a) return r(`Doučování němčiny online 1 na 1 – rezervace termínu | ${BRAND}`,
      `Doučování němčiny 1 na 1 od A1 do B2: příprava na písemky, maturitu i konverzaci. Vyber si volný termín v kalendáři.`);
    return null;
  }
  return { SITE, BRAND, meta, cut, strip, LEVEL_NAME };
})();
