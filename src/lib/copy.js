// ─────────────────────────────────────────────────────────────────────────────
// Doc §7: VEŠKERÝ viditelný text na landing page pochází z tohoto souboru.
// Komponenty čtou pouze odtud; nikdy neobsahují vlastní text.
// Jazyk: čeština (cs) — transkreace přizpůsobená pro český trh.
// Konvence "*Rich": pole segmentů {t, b?, hi?} pro inline zvýraznění
// (b = tučně, hi = zelené zvýraznění). Vykresluje se pomocí RichText.astro.
// ─────────────────────────────────────────────────────────────────────────────

export const copy = {
  metadata: {
    lang: 'cs',
    title: 'Nejlepší 5⭐ kuchařka pro pomalý hrnec se 141 fantastickými recepty',
    description:
      'Chcete teplou večeři bez stresu přesně v 19:00? 141 lahodných a zdravých receptů do pomalého hrnce z běžných surovin a bleskovou přípravou. Více než 16 500 rodin už podle nich vaří a dávají průměrné hodnocení 5 hvězdiček.',
    canonical: 'https://pomaly-hrnec.crearis.online',
    ogImage: '/og-cover.webp',
    ogType: 'website',
    ogLocale: 'cs_CZ',
    siteName: 'Kuchařka pro pomalý hrnec',
  },

  a11y: {
    skipToContent: 'Přejít na hlavní obsah',
    reviewsRegion: 'Hodnocení zákazníků',
    valuePropsRegion: 'Výhody v kostce',
    footerNav: 'Navigace v zápatí',
    starsLabel: 'hvězdiček',
  },

  hero: {
    title: 'Kuchařka pro pomalý hrnec',
    subtitle: 'Sednout si k večeři v klidu a bez shonu? O tom sní snad každý!',
    socialProof: {
      strong: 'Více než 16 500 rodin',
      rest: ' už podle těchto receptů vaří a dávají jim průměrné hodnocení',
      stars: 5,
    },
    ctaPrimary: { label: 'Objednat e-knihu (PDF)', sub: 'nejvýhodněji, obratem na váš e-mail' },
    pricePerRecipe: { pre: 'Vychází to jen na', amount: '1,40 Kč', post: 'za recept' },
    book: {
      title: 'Pomalý hrnec',
      subtitle: 'Snadno a Chutně',
      author: 'Jana Dvořáková',
      badge: '141 receptů',
      spine: 'POMALÝ HRNEC',
    },
    imageAlt: 'Pokrm z pomalého hrnce s křehkým hovězím masem a čerstvou zeleninou, připravený k podávání',
  },

  valueProps: [
    {
      icon: 'pot',
      title: 'Večeře na stole přesně v 19:00',
      text: 'Suroviny nakoupíte v každém supermarketu, postup je jasný a naprosto blbuvzdorný.',
    },
    {
      icon: 'clock',
      title: 'Minimum času v kuchyni',
      text: 'Jídlo připravíte doslova za pár minut, zbytek odmaká hrnec za vás.',
    },
    {
      icon: 'chef',
      title: 'Chuť jako z luxusní restaurace',
      text: 'Dokonale propojené chutě a křehké maso, které se rozpadá na jazyku – u vás doma!',
    },
  ],

  story: {
    heading: 'Večeře úplně bez nervů',
    paragraphs: [
      'Stává se vám někdy, že jen zíráte do lednice a máte úplné okno, co zase uvařit?',
      'A v tom největším odpoledním shonu po práci vám prostě nezbývá energie na vymýšlení něčeho zdravého a dobrého?',
      'Naprosto vám rozumím!',
    ],
    highlightRich: [
      { t: 'Ale dnes, díky pomalému hrnci, servíruju rodině ' },
      { t: 'neskutečně dobrá jídla', hi: true },
      { t: ' a zároveň ' },
      { t: 'šetřím obrovskou spoustu času', hi: true },
      { t: '!' },
    ],
    question: 'Chcete mít taky každý den v 19:00 na stole teplou večeři a nohy v teple?',
    answer: 'Pak pro vás mých 141 poctivých, zdravých a otestovaných receptů bude naprostou záchranou!',
    closer: 'Prostě si jen sednete ke stolu a užíváte si skvělé jídlo s rodinou – no kdo by to nebral?',
    imageAlt: 'Poctivý guláš se zeleninou, který se ještě kouří, servírovaný rovnou z pomalého hrnce',
  },

  buyerReviews: {
    heading: 'Co o kuchařce říkají ti, kteří podle ní už vaří:',
    items: [
      {
        name: 'Marie V.',
        source: 'Trustpilot',
        rating: 5,
        title: 'Nedávno jsem si pořídila všechny e-knihy…',
        quote:
          'Koupila jsem si rovnou všechny díly a jsem prostě nadšená! Už jsem podle nich v mém CrockPotu vařila několikrát. Všechno je to hrozně jednoduché a neuvěřitelně dobré. Ráda vařím na víc dní dopředu a tohle je záchrana. Recepty jsou krásně srozumitelné a časy vaření sedí na minutu! Už se klepu na další díl!',
      },
      {
        name: 'Radka Veselá',
        source: 'Google',
        rating: 5,
        title: 'Rozhodně stojí za to!',
        quote:
          'Kuchařku mám pár týdnů a radost mi udělala hned, jak jsem ji otevřela. Je narvaná super recepty, postupy jsou vysvětlené úplně polopatě, včetně toho, jak dlouho to nechat v hrnci. Na začátku je navíc hodně praktický seznam receptů. Nelituju jediné koruny, stojí to za to!!',
      },
      {
        name: 'Alena Kratochvílová',
        source: 'Trustpilot',
        rating: 5,
        title: 'Už třetí kniha od Jany…',
        quote:
          'Samozřejmě jsem si musela pořídit i třetí díl a zase klobouk dolů! Ty její recepty jsou prostě famózní, přehledné, z dostupných surovin, ale přitom s překvapivými kombinacemi. Dalo mi to obrovskou inspiraci a teď vařím s mnohem větší radostí!',
      },
      {
        name: 'Lenka D.',
        source: 'Trustpilot',
        rating: 4,
        title: 'Parádní recepty',
        quote:
          'Moc dobrá jídla. Hned první recept se mi povedl na jedničku, což se u jiných kuchařek hned tak nestává. Můžu jen a jen doporučit.',
      },
      {
        name: 'Tomáš V.',
        source: 'Google',
        rating: 5,
        title: 'Nejlepší kniha pro pomalé vaření',
        quote:
          'Koupil jsem si to pro sebe a je tam mrak jednoduchých, ale chuťově neskutečných receptů. Všechno rozebrané krok za krokem z ingrediencí, co koupíte v každé sámošce. A hlavně se to vždycky povede! Tohle je nejlepší kuchařka na pomalý hrnec, jakou jsem kdy měl v ruce. Doporučuju všema deseti!',
      },
      {
        name: 'Martina Nováková',
        source: 'Trustpilot',
        rating: 5,
        title: 'Vzala jsem si díl 1 a 2…',
        quote:
          'Pořídila jsem si první dva díly a lidi, to je pecka! Jsou tak výborné, doporučuju každému, ať to zkusí, najednou mě to vaření i baví!',
      },
    ],
  },

  inspiration: {
    heading: 'Konec každodenní otázky: "Co mám sakra dneska vařit?"',
    subheading: 'Taky to znáte?',
    paragraphs: [
      'Hodiny projíždíte internet a hledáte ten dokonalý recept do pomaláče... myslíte si, že jste konečně narazili na poklad, a výsledek? Voda bez chuti, která vypadá jak z nemocniční jídelny.',
      'Nejste v tom sami!',
      'Ale jde to i jinak.',
    ],
    highlight:
      'S touhle kuchařkou se vám stane, že stejné jídlo budete jíst maximálně dvakrát do roka – takovou pestrost najednou ve vaší kuchyni objevíte.',
    cta: 'Ano, chci mít všechny tyhle recepty hned u sebe!',
    priceLabel: 'Nyní jen za',
    price: '199 Kč',
  },

  benefits: {
    heading: 'Vaše výhody v kostce',
    items: [
      {
        title: 'Garance vrácení peněz (14 dní)',
        text: 'Nakupujete naprosto bez rizika. Pokud nebudete spokojeni, máte 14denní záruku na vrácení celé částky.',
      },
      {
        title: 'Zdravá a poctivá chuť',
        text: 'Jídla plná chuti, postavená na zdravém základu, s hromadou zeleniny a naprosto bez umělých polotovarů.',
      },
      {
        title: 'Běžně dostupné suroviny',
        text: 'Všechny ingredience z mých receptů bez problémů nakoupíte v nejbližším supermarketu.',
      },
      {
        title: 'Blesková příprava',
        text: 'S jasným postupem krok za krokem máte fantastickou večeři nachystanou za pár minut, aniž byste museli stát u plotny.',
      },
    ],
    categories: [
      'Křehké a šťavnaté hovězí',
      'Překvapivě luxusní polévky',
      'Hřejivá domácí jídla jako krémová rizota, ale i skvělé těstoviny, kuřecí a ryby',
    ],
  },

  bonuses: {
    eyebrow: 'Bonusy k objednávce',
    heading: '5 bonusů zdarma ke každé kuchařce',
    subheading: 'Abyste se do vaření pustili hned a bez zbytečného přemýšlení, přidávám ke knize ještě tohle:',
    freeWord: 'ZDARMA',
    items: [
      {
        tag: 'Bonus 1',
        title: 'Jídelníček na celé 4 týdny',
        text: '28 večeří naplánovaných den po dni. Konec věčné otázky „co dneska uvařím?" — stačí se podívat do plánu a jdete vařit.',
        value: '349 Kč',
      },
      {
        tag: 'Bonus 2',
        title: 'Nákupní seznamy hotové za vás',
        text: 'Ke každému týdnu přehledný seznam, seřazený rovnou podle regálů v obchodě. Projdete supermarket rychle a na nic nezapomenete.',
        value: '249 Kč',
      },
      {
        tag: 'Bonus 3',
        title: 'Průvodce „Nikdy víc vodové a bez chuti"',
        text: 'Jasná tabulka časů pro nízký i vysoký stupeň, jednoduchá pravidla a návod, jak si na pomalý hrnec přizpůsobíte úplně jakýkoli recept.',
        value: '299 Kč',
      },
      {
        tag: 'Bonus 4',
        title: 'Uvařte jednou, jezte celý týden',
        text: 'Kompletní návod na předvaření a mražení. Navaříte si dopředu a večeři pak máte na stole za pár minut.',
        value: '249 Kč',
      },
      {
        tag: 'Bonus 5',
        title: 'Bonusová sbírka: dezerty z pomalého hrnce',
        text: 'Přes 25 receptů na sladké tečky, které hrnec zvládne za vás — od krémových pudinků po vláčné koláče.',
        value: '349 Kč',
      },
    ],
    totalLabel: 'Hodnota všech bonusů dohromady',
    totalValue: '1 495 Kč',
    freeLine: 'Dnes máte všech 5 bonusů ZDARMA',
  },

  socialReviews: {
    heading: 'Co o nás píšou lidé na sítích',
    items: [
      {
        name: 'Kamila Svobodová',
        source: 'WhatsApp',
        quote:
          'Jsem úplně nadšená, ta čekanka byla famózní, kadeřávek taky a ten recept s klobáskama je u nás teď absolutní hit. Miluju domácí jídla. V pondělí dělám chilli con carne s pečenými batáty.',
      },
      {
        name: 'Markéta Černá',
        source: 'WhatsApp',
        quote:
          'Dneska jsme zase měli orzo, je to něco neuvěřitelného, s tvými recepty jsem se fakt našla!',
      },
      {
        name: 'Alice Benešová',
        source: 'Facebook',
        quote:
          'Neskutečná dobrota!! Přidala jsem trochu chilli pro grády. Manžel prohlásil, že by se to dalo podávat v restauraci!!',
      },
      {
        name: 'Katka Horáková',
        source: 'Facebook',
        quote:
          'Včera mi knížka přišla a dneska už jsem vařila rajskou polévku. Moji chlapi to schválili na 100 %, takže ji definitivně zařazujeme do pravidelného menu.',
      },
      {
        name: 'Klára Vlčková',
        source: 'Facebook',
        quote: 'Dneska jsem dělala polévku soto, je to neskutečná bomba!!!!!',
      },
      {
        name: 'tomas_m',
        source: 'Instagram',
        quote: 'Moc hezká kniha se super recepty, které fungují.',
      },
    ],
  },

  showcase: {
    heading: 'Je na čase sklízet doma pochvaly!',
    items: [
      { title: 'Maso, co se rozpadá na jazyku', imageAlt: 'Křehké maso z pomalého hrnce s mrkví a bylinkami' },
      { title: 'Fantastické polévky', imageAlt: 'Čerstvá, krémová polévka připravená v pomalém hrnci' },
    ],
  },

  finalCta: {
    kicker: 'Staňte se mistry pomalého hrnce bez námahy!',
    heading: 'Nechte pomalý hrnec, ať vám promění kuchyni!',
    lead: 'Rozhodněte se pro chutné, zdravé a poctivé domácí jídlo, se kterým není žádná práce.',
    paragraphs: [
      'Změňte způsob, jakým vaříte, s mými recepty. Objevte pečlivě sestavená jídla, chytré fígle a užívejte si luxusní večeře bez zbytečného stresu.',
      'Inspirujte se ještě dnes a ušetřete si hodiny hledání receptů a stání u sporáku!',
    ],
    cta: 'Objednat tuto skvělou kuchařku hned teď',
    ctaNote: '14denní záruka! Už nikdy si nebudete lámat hlavu s tím, co uvařit!',
    imageAlt: 'Kuchařka pro pomalý hrnec vedle čerstvě uvařeného, kouřícího jídla',
  },

  ratings: {
    heading: 'Hodnocení',
    items: [
      {
        platform: 'Trustpilot',
        score: '4,8',
        max: '5',
        count: '208',
        countLabel: 'recenzí',
        note: 'Ověřený profil',
      },
      {
        platform: 'Google',
        score: '4,8',
        max: '5',
        count: '89',
        countLabel: 'recenzí',
        note: 'Mediální agentura',
      },
    ],
  },

  testimonials: {
    heading: 'Další názory na mé recepty',
    items: [
      {
        title: 'Talíře jsou vždycky vylízané do čistá!',
        quote:
          'Odkdy vařím podle tvé knihy, tak i moji puberťáci všechno snědí bez mrkání, chutná jim naprosto všechno!',
      },
      {
        title: 'Stačí si jen ukázat',
        quote:
          'Je to prostě pecka! Je tam tak obrovský výběr, že si jen nalistuju pár stránek a hned vím, jakou dobrotu pošlu na stůl.',
      },
      {
        title: 'Naprostý top!',
        quote:
          'Nikdy bych nevěřila, že dokážu uvařit takhle dobré jídlo s tak malým úsilím. Prostě top!',
      },
    ],
    cta: 'Objednat nyní',
  },

  about: {
    heading: 'Něco málo o mně...',
    name: 'Jana Dvořáková',
    intro: 'Ahoj, jsem Jana Dvořáková a jsem zarytý fanoušek pomalého hrnce',
    paragraphs: [
      'Před lety jsem dostala pomalý hrnec jako dárek a tehdy jsem naprosto "propadla" kouzlu pomalého vaření.',
      'Už více než 14 let směle experimentuji a hrnec jede u nás doma minimálně 3–4krát do týdne.',
      'Jsem vdaná a mám dva puberťáky; ať žije ten šílený kolotoč s rostoucími dětmi, různými rozvrhy ve škole i v práci a stovkami tréninků. Bez pomalého hrnce by byla večeře v naší rodině mnohem, mnohem složitější a nervy drásající úkol!',
      'Chcete se o mně, o mé knize nebo o naší komunitě kolem pomalého hrnce dozvědět víc? Klidně mi napište e-mail, moc ráda vám pomůžu!'
    ],
    cta: 'ANO, chci začít vařit podle kuchařky',
    imageAlt: 'Svěží a barevné jídlo, připravené s láskou doma v pomalém hrnci',
  },

  closing: {
    heading: 'Recepty v knize',
    primaryCta: 'Objednat knihu',
    altCta: 'Ne, raději chci jen e-knihy',
  },

  footer: {
    brand: 'Kuchařka pro pomalý hrnec',
    author: 'od Jany Dvořákové',
    tagline: 'Vaření bez stresu, zdravě a s neuvěřitelnou chutí — 141 receptů, co se vždycky povedou.',
    copyright: '© 2026 Mamsatwork · Všechna práva vyhrazena.',
    links: [
      { label: 'Obchodní podmínky', href: '#' },
      { label: 'Ochrana osobních údajů', href: '#' },
      { label: 'Kontakty', href: '#' },
    ],
  },
};