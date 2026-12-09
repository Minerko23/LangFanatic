/* Zeměpis jednoduše: krátké věty, kterým rozumí dítě i dospělý, a mapa každé země.
 * lines: [ikona, text]; map: [západ, jih, východ, sever] (bbox pro OpenStreetMap), pin: [šířka, délka] hlavního města */
window.GEO_SIMPLE = {
  overview: {
    map: [2.5, 45.6, 17.6, 55.2],
    lines: [
      ['globe', 'Německy se mluví v pěti zemích, které leží hned vedle sebe uprostřed Evropy.'],
      ['pin', 'Německo a Rakousko jsou naši sousedé. Do Německa to máme z Prahy autem asi dvě hodiny.'],
      ['users', 'Dohromady tam žije přes 100 milionů lidí. To je skoro desetkrát víc než u nás v Česku.'],
      ['sparkle', 'Dvě z těch zemí jsou tak malé, že je projedete autem za necelou hodinu: Lichtenštejnsko a Lucembursko.'],
    ],
  },
  nemecko: {
    map: [5.6, 47.2, 15.3, 55.1], pin: [52.52, 13.405],
    lines: [
      ['pin', 'Německo je náš soused. Leží na sever a na západ od Česka.'],
      ['layers2', 'Je to velká země, asi čtyřikrát a půlkrát větší než Česko.'],
      ['users', 'Žije tam asi 83 milionů lidí. To je osmkrát víc než u nás.'],
      ['landmark', 'Hlavní město je Berlín. Žije v něm skoro třikrát víc lidí než v Praze.'],
      ['euro', 'Platí se tam eurem, stejně jako na Slovensku.'],
      ['leaf', 'Na severu je moře a pláže, na jihu vysoké hory, kterým se říká Alpy.'],
      ['message', 'Ahoj se tam řekne „Hallo“ a děkuji se řekne „Danke“.'],
      ['sparkle', 'Němci mají rádi chleba. Peče se tam přes 3 000 druhů!'],
    ],
  },
  rakousko: {
    map: [9.3, 46.3, 17.3, 49.1], pin: [48.208, 16.373],
    lines: [
      ['pin', 'Rakousko je náš soused na jihu. Z Brna do Vídně je to autem jen asi hodina a půl.'],
      ['layers2', 'Je skoro stejně velké jako Česko.'],
      ['users', 'Žije tam asi 9 milionů lidí, tedy o něco méně než u nás.'],
      ['landmark', 'Hlavní město je Vídeň. Kdysi tam vládli císaři a dodnes tam stojí krásné zámky.'],
      ['euro', 'Platí se tam eurem.'],
      ['leaf', 'Velkou část země zabírají hory. V zimě se tam hodně lyžuje.'],
      ['message', 'Místo „Hallo“ tam lidé často říkají „Servus“ nebo „Grüß Gott“.'],
      ['sparkle', 'Narodil se tam slavný skladatel Mozart. Jeho město Salcburk je plné hudby.'],
    ],
  },
  svycarsko: {
    map: [5.8, 45.75, 10.6, 47.9], pin: [46.948, 7.447],
    lines: [
      ['pin', 'Švýcarsko leží v horách, kousek pod Německem. S Českem nesousedí.'],
      ['layers2', 'Je asi o polovinu menší než Česko.'],
      ['users', 'Žije tam asi 9 milionů lidí.'],
      ['landmark', 'Hlavní město je Bern. Největší město je ale Curych.'],
      ['euro', 'Neplatí se tam eurem, ale švýcarským frankem.'],
      ['message', 'Mluví se tam čtyřmi jazyky: německy, francouzsky, italsky a rétorománsky. Ahoj se německy řekne „Grüezi“.'],
      ['leaf', 'Jsou tam vysoké hory s ledovci a spousta čistých jezer.'],
      ['sparkle', 'Švýcarsko je známé čokoládou, sýrem s dírami a hodinkami.'],
    ],
  },
  lichtenstejnsko: {
    map: [9.35, 47.0, 9.75, 47.3], pin: [47.141, 9.521],
    lines: [
      ['pin', 'Lichtenštejnsko je malinká země mezi Švýcarskem a Rakouskem.'],
      ['layers2', 'Je menší než Praha. Celé ho projedete autem asi za půl hodiny.'],
      ['users', 'Žije tam jen asi 40 tisíc lidí, to je jako jedno menší české město.'],
      ['landmark', 'Hlavní město je Vaduz. Na kopci nad ním stojí hrad, kde bydlí kníže.'],
      ['euro', 'Platí se tam švýcarským frankem.'],
      ['leaf', 'Je tam řeka Rýn a kolem dokola hory.'],
      ['sparkle', 'Knížata z Lichtenštejna dřív žila i u nás. Patřil jim třeba zámek Lednice na jižní Moravě.'],
    ],
  },
  lucembursko: {
    map: [5.6, 49.4, 6.6, 50.2], pin: [49.611, 6.13],
    lines: [
      ['pin', 'Lucembursko je malá země mezi Německem, Francií a Belgií.'],
      ['layers2', 'Je menší než Liberecký kraj. Projedete ho autem asi za hodinu.'],
      ['users', 'Žije tam asi 670 tisíc lidí, to je asi jako Brno a Ostrava dohromady.'],
      ['landmark', 'Hlavní město se jmenuje stejně jako země: Lucemburk.'],
      ['euro', 'Platí se tam eurem.'],
      ['message', 'Lidé tam mluví lucembursky, německy i francouzsky. Ahoj se řekne „Moien“.'],
      ['sparkle', 'Český král a císař Karel IV. pocházel z rodu Lucemburků.'],
    ],
  },
};
