import type { Content } from './types';

/* All Serbian copy lives here.
   PENDING: native-speaker review — see indexa-sr-copy-za-pregled.md.
   Apply the reviewer's edits in this file only; nothing else needs touching. */

export const sr: Content = {
  locale: 'sr',
  htmlLang: 'sr-Latn',
  path: '/sr',
  altPath: '/',

  meta: {
    title: 'SEO optimizacija i tehnički SEO | Indexa Beograd',
    description:
      'Tehnička i višejezična SEO optimizacija na engleskom, španskom i srpskom. Međunarodna SEO arhitektura, migracije i indeksiranje, implementirano u vašem kodu, a ne predato kao lista preporuka.',
    ogTitle: 'SEO optimizacija i tehnički SEO | Indexa Beograd',
    ogDescription: 'Tehnička i višejezična SEO optimizacija, implementirana u vašem kodu.',
    ogLocale: 'sr_RS',
    ogLocaleAlt: 'en',
  },


  nav: {
    cta: 'Besplatna dijagnostika',
    ctaId: 'diagnosis',
    menuServices: 'Usluge',
    menuIndustries: 'Industrije',
    menuItems: {
      services: [
        { id: 'audit-seo', title: 'SEO audit', blurb: 'Dijagnoza koja određuje šta se popravlja prvo.' },
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Obilazak sajta, indeksiranje, canonical oznake i Core Web Vitals.' },
        { id: 'local-seo', title: 'Lokalni SEO', blurb: 'Google Business Profile i stranice po gradovima.' },
        { id: 'seo-agencija-beograd', title: 'SEO agencija u Beogradu', blurb: 'Za firme koje posluju u Srbiji.' },
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'hreflang, namera po tržištu i migracije.' },
        { id: 'ai-visibility', title: 'AI vidljivost', blurb: 'Šta Google i asistenti čitaju pre nego što vas citiraju.' },
        { id: 'programmatic-seo', title: 'Programatski SEO', blurb: 'Stranice iz vaših podataka, samo tamo gde postoji potražnja.' },
        { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Plan i pregled za timove koji sami sprovode izmene.' },
      ],
      industries: [
        { id: 'industry-legal', title: 'Advokatske kancelarije', blurb: 'Jedna stranica po oblasti prakse, u regulisanoj delatnosti.' },
        { id: 'industry-saas', title: 'B2B SaaS', blurb: 'Više tržišta, hreflang i AI vidljivost.' },
        { id: 'industry-food', title: 'Hrana i nutricionizam', blurb: 'Izvoznici koji traže kupce u inostranstvu.' },
        { id: 'industry-ecommerce', title: 'E-trgovina', blurb: 'Filteri, varijante i budžet obilaska.' },
        { id: 'industry-machinery', title: 'Industrijske mašine', blurb: 'Tehnički listovi i kupci koji sporo odlučuju.' },
        { id: 'industry-education', title: 'Obrazovne ustanove', blurb: 'Programi, upisi i vrhunci potražnje.' },
      ],
    },
    links: [
      { id: 'results', label: 'Rezultati' },
      { id: 'blog', label: 'Blog' },
      { id: 'field-notes', label: 'Beleške sa terena' },
      { id: 'about', label: 'O meni' },
      { id: 'pricing', label: 'Koliko košta' },
    ],
    menuOpen: 'Meni',
    menuClose: 'Zatvori',
  },

  hero: {
    kicker: 'EN / ES / SR · Beograd',
    h1: 'SEO optimizacija koja se piše u kodu.',
    sub: 'Tehnički i višejezični SEO za kompanije čiji prihod zavisi od pretrage.',
    lede:
      'Većina problema sa vidljivošću u pretrazi ne rešava se objavljivanjem još sadržaja. Oni leže u tome kako je sajt napravljen, kako barata jezicima i šta Google i AI asistenti zaista mogu da pročitaju sa njega. Te probleme pronalazim alatima koje sam sâm napravio, a onda ih rešavam, umesto da vam pošaljem izveštaj i poželim sreću.',
    ledeEmphasis: 'Razgovarate sa osobom koja radi posao, od početka do kraja.',
    ctaPrimary: 'Zakažite tehničku analizu',
    ctaSecondary: 'Šta je uključeno',
    metaLineBold: 'Beograd',
    metaLine: ' · klijenti u Čileu, Danskoj i Australiji',
    credentialsBold: '6 godina',
    credentials: ' iskustva · SEMrush i HubSpot sertifikati (on-page i tehnički SEO) · Google sertifikat za Google Ads',
    panelFile: 'app/layout.tsx',
    panelFileNote: ', hreflang cluster',
    panelChip: '8 tržišta',
    panelStat: '14/23',
    panelFoot:
      'lokalizovanih stranica nije bilo prikazano sopstvenom tržištu. Nevažeći kôd regiona i neusklađena kosa crta na kraju URL-a prekinuli su povratne veze kroz ceo klaster.',
  },

  pipeline: [
    'obilazak sajta',
    'obrada + klasifikacija',
    'poređenje sa osnovom',
    'ispravka',
    'pregled',
    'objava',
  ],

  approach: {
    label: 'Pristup',
    h2: 'Većina agencija ume da kaže šta ne valja. Mnogo manje njih ume to da popravi.',
    paras: [
      'Tehnički audit se obično završava tamo gde počinje teži deo: lista nalaza predata development timu koji ima sopstveni plan, sopstvene prioritete i nijedan poseban razlog da veruje onome ko je tu listu napisao. Šest meseci kasnije polovina je i dalje nerešena.',
      'Ja radim obrnuto. Čitam kôd, pokrećem obilaske sajta, pišem skripte za migraciju i sprovodim izmene. Kada je način na koji je sajt napravljen razlog zašto stranice nisu indeksirane, to je ispravka, a ne preporuka.',
    ],
    tableHeadLeft: 'Šta obično dobijate',
    tableHeadRight: 'Šta dobijate ovde',
    rows: [
      ['Dokument sa nalazima i mesečni poziv', 'Nalaze, i izmenu koja ih rešava'],
      [
        'Account menadžera koji prosleđuje pitanja stručnjaku kojeg nikada ne upoznate',
        'Jednu osobu na pozivu, koja je ujedno i osoba koja radi na kodu',
      ],
      ['Implementacija je vaš problem', 'Posao stiže u vaš sistem, uz pregled vašeg tima'],
      [
        'Izveštaj sastavljen od onoga što alat izveze',
        'Izveštaj napravljen prema pitanjima koja ste zaista postavili',
      ],
    ],
  },

  services: {
    label: 'SEO usluge',
    h2: 'SEO osnove su minimum, a ne ponuda.',
    intro:
      'Svaka agencija na ovom tržištu prodaje prvi blok ispod. Neophodan je, uključen je u svaku saradnju, i ništa u njemu nije razlog da izaberete bilo koga. Dva bloka ispod njega su mesto gde se posao zaista razlikuje.',
    localNote: 'Poslujete u Srbiji?',
    localLink: 'Kako radim kao SEO agencija u Beogradu',
    bands: [
      {
        tier: '01 · minimum',
        pageId: 'technical-seo',
        title: 'SEO osnove',
        note:
          'Uključeno u svaku saradnju. Urađeno kako treba, mereno pošteno, i nikada predstavljeno kao razlog da nekoga angažujete.',
        tiles: [
          { ix: '01.1', label: 'Tehnički audit i dijagnostika obilaska' },
          { ix: '01.2', label: 'Istraživanje ključnih reči i namere pretrage' },
          { ix: '01.3', label: 'On-page: naslovi, struktura, interni linkovi' },
          { ix: '01.4', label: 'Brifovi za sadržaj i uređivački pravac' },
          { ix: '01.5', label: 'Profil linkova i digitalni PR' },
          { ix: '01.6', label: 'Lokalni SEO i Google Business Profile' },
          { ix: '01.7', label: 'Brzina sajta i Core Web Vitals' },
          { ix: '01.8', label: 'Izveštavanje i atribucija' },
        ],
      },
      {
        tier: '02 · specijalnost',
        title: 'Pretraga na više jezičkih tržišta',
        note:
          'Engleski, španski i srpski rade se direktno, ne prevode se uz nadu da će proći. Deo posla koji većina agencija tiho odbija.',
        tiles: [
          { ix: '02.1', label: 'hreflang arhitektura i integritet' },
          { ix: '02.2', label: 'Istraživanje namere po tržištu' },
          { ix: '02.3', label: 'Strategija međunarodnih URL-ova i domena' },
          { ix: '02.4', label: 'Lokalizacija umesto prevoda' },
          { ix: '02.5', label: 'Analiza kanibalizacije između tržišta' },
          { ix: '02.6', label: 'Mapiranje SERP-a i konkurencije po tržištu' },
          { ix: '02.7', label: 'Migracija kroz više lokalizacija' },
          { ix: '02.8', label: 'Pregled izvornog govornika van ta tri jezika' },
        ],
      },
      {
        tier: '03 · inženjering',
        title: 'Automatizacija i alati',
        note:
          'Posao za koji je potreban neko ko ume i da dijagnostikuje problem i da napravi ono što ga rešava.',
        tiles: [
          { ix: '03.1', label: 'Izmene sprovedene, a ne samo opisane' },
          { ix: '03.2', label: 'Noćni obilazak i praćenje regresija' },
          { ix: '03.3', label: 'Strukturirani podaci i graf entiteta' },
          { ix: '03.4', label: 'Planiranje i sprovođenje migracije' },
          { ix: '03.5', label: 'Analiza uz pomoć AI na velikoj količini podataka' },
          { ix: '03.6', label: 'Praćenje vidljivosti u AI odgovorima' },
          { ix: '03.7', label: 'Prilagođeni izveštaji na platformi Reportr' },
          { ix: '03.8', label: 'Analiza log fajlova i podataka preko API-ja' },
        ],
      },
    ],
    bandCta: 'Pročitajte više',
  },

  multilingual: {
    label: 'Tržišta i jezici',
    h2: 'Višejezični SEO',
    paras: [
      'Višejezični SEO ne pada na tekstu, već na instalacijama: povratne veze koje ne uzvraćaju, nevažeći kodovi regiona, dva tržišta koja se takmiče za isti upit ili migracija koja tiho ostavi pola tržišta bez veze. To su inženjerske greške i nevidljive su u izveštaju o pozicijama.',
      'Zato ga vodi jedna osoba koja radi na sva tri jezika: ista osoba koja pregleda tehničku arhitekturu istražuje kako ljudi pretražuju na svakom tržištu i odlučuje kako da lokalizuje. Ništa ne prolazi kroz prevodioca koji nikada nije video SERP.',
    ],
    matrixBar: 'matrica hreflang povratnih veza: ',
    legend: ['povratna veza važeća', 'nedostaje ili nevažeća', 'sama na sebe'],
    langs: ['Engleski, direktno', 'Španski, direktno', 'Srpski, direktno'],
    langsSecondary: 'Portugalski, nemački, francuski, nordijski, uz izvornog govornika',
    directions: [
      {
        from: 'SR',
        to: 'EU / US',
        title: 'Srpske kompanije koje prodaju u inostranstvu',
        body:
          'Izvozna proizvodnja, IT usluge, specijalizovana oprema. Problem sa pretragom je na engleskom i nemačkom, ne na srpskom.',
      },
      {
        from: 'ES',
        to: 'LATAM',
        title: 'Španske kompanije koje ulaze u Latinsku Ameriku',
        body:
          'Španija i Latinska Amerika nisu jedno tržište. Tretirati ih kao jedno je najčešći način na koji ovo pukne.',
      },
      {
        from: 'EU',
        to: 'LATAM',
        title: 'Evropske kompanije koje ulaze na španskogovorna tržišta',
        body:
          'Za one koji žele da razgovaraju sa izvornim govornikom tržišta i da razumeju kako kupci koji govore španski zaista pretražuju, bez oslanjanja na prevode.',
      },
    ],
  },

  machine: {
    label: 'Automatizacija',
    h2: 'Najveći deo ovoga radi bez mene. To je i poenta.',
    intro:
      'Obilazak sajta, obrada, klasifikacija i poređenje su mašinski posao i rade svake noći, bez obzira na to da li neko gleda. Modeli preuzimaju delove kojima treba jezik (klasifikaciju namere, grupisanje entiteta, pripremu strukturiranih podataka), a svaki rezultat prolazi kroz pregled pre nego što stigne na vaš sajt. Procena ostaje ljudska. Količina ne.',
    dagBar: 'noćni proces',
    dagFoot:
      'Proces je isti bez obzira na to da li imam pristup kodu. Sa pristupom, rezultat je izmena koju sprovodim sâm. Bez njega, dokumentovan skup izmena koji vaši programeri mogu da primene i provere.',
    dagLabels: {
      input: 'ULAZ',
      machine: 'MAŠINA',
      gate: 'PREGLED',
      output: 'IZLAZ',
      crawl: 'obilazak sajta',
      gsc: 'Search Console API',
      logs: 'log fajlovi servera',
      parse: 'obrada + namera',
      diff: 'poređenje sa osnovom',
      entities: 'entiteti + schema',
      reviewA: 'ljudski',
      reviewB: 'pregled',
      pr: 'izmena u kodu',
      changeSet: 'skup izmena',
      modelAssisted: 'uz pomoć modela',
      everyChange: 'svaka izmena',
      withRepo: 'sa pristupom',
      withoutRepo: 'bez pristupa',
      caption: 'pokreće se u 03:00 UTC · ništa ne stiže na sajt bez pregleda',
    },
    logRun: 'izvršavanje',
    logLive: 'UŽIVO',
    logElapsed: 'proteklo',
    logLines: [
      { ts: '03:00:02', text: 'početak obilaska <v>2.148</v> url · <v>6</v> lokalizacija' },
      { ts: '03:04:19', text: 'red za renderovanje ispražnjen <ok>ok</ok>' },
      { ts: '03:04:51', text: 'klasifikacija namere → <v>6</v> grupa' },
      { ts: '03:05:30', text: 'provera schema <warn>31 upozorenje</warn>' },
      { ts: '03:06:11', text: 'sukob canonical oznaka <err>4</err> šablona' },
      { ts: '03:06:44', text: 'hreflang povratne veze <err>prekinute</err> <v>de↔nb</v>' },
      { ts: '03:07:02', text: 'poređenje sa osnovom <v>+18 −6</v>' },
      { ts: '03:07:40', text: 'nacrt ispravke <ok>spreman</ok>' },
      { ts: '08:12:05', text: 'pregled <v>sebastian</v> <ok>odobreno</ok>' },
      { ts: '08:12:31', text: 'izmena <v>#412</v> → <ok>čeka objavu</ok>' },
    ],
  },

  engineering: {
    label: 'Inženjering',
    h2: 'Kada SEO traži inženjering.',
    intro:
      'Web razvoj, softver i automatizacija: radim i to, za potrebe SEO-a. Sve što napravim meri se prema istoj početnoj vrednosti kao i ostatak posla.',
    cards: [
      {
        tag: 'Izmene na sajtu',
        title: 'Web razvoj',
        body: 'Ako ispravka živi u kodu sajta, ja je napišem i ostavim spremnu za pregled, ili je primenim na vašoj platformi.',
      },
      {
        tag: 'Praćenje i skripte',
        title: 'Automatizacija',
        body: 'Zakazani obilasci, provere regresija, skripte za migraciju i masovne izmene, da ponavljajući posao ne zavisi ni od čijeg pamćenja.',
      },
      {
        tag: 'Alati po meri',
        title: 'Softver',
        body: 'Izveštaji i analize napravljeni oko pitanja koja su važna u vašem slučaju, umesto onoga što alat izveze.',
      },
    ],
  },

  work: {
    label: 'Kako sarađujemo',
    h2: 'Tri načina da počnemo. Prvim kreće većina.',
    intro:
      'Dve stvari ih razdvajaju: da li posao ima rok završetka i na čijem stolu završava implementacija. Većina klijenata kreće od jednog jasno definisanog problema, što je najjeftiniji način da proverite da li valjam, pa pređe na stalnu saradnju kada dobiju odgovor.',
    lanes: [
      {
        title: 'Rešavamo jednu stvar',
        who: 'Nešto konkretno je pokvareno, ili će biti',
        entryBadge: 'VEĆINA KLIJENATA KREĆE ODAVDE',
        shape: 'OGRANIČENO · IMA ROK',
        shapeFinite: true,
        barSelf: 100,
        barClient: 0,
        keyLeft: 'Indexa radi posao',
        keyRight: 'pa ga predaje',
        keyRightSage: true,
        desc:
          'Jedan definisan problem, jedna fiksna cena, jedan rok isporuke. Migracija koja je pokvarila sajt, stranice koje su prestale da se indeksiraju, međunarodna postavka koja nikada nije radila, ili migracija koju tek treba da uradite i ne želite da pogrešite.',
        chips: ['Fiksni obim', 'Fiksna cena', 'Fiksni rok', 'Sa dokazima'],
      },
      {
        title: 'Vodimo ceo SEO',
        who: 'Nemate nikoga ko radi pretragu',
        shape: 'STALNO · MINIMUM 12 MESECI',
        barSelf: 88,
        barClient: 12,
        barFade: true,
        keyLeft: 'Indexa radi posao',
        keyRight: 'vi odobravate',
        desc:
          'Preuzimamo organsku pretragu i nastavljamo da je vodimo, bez roka završetka: strategija, tehnički posao, pravac sadržaja i sama implementacija. Minimalni ugovor je 12 meseci.',
        chips: ['Blokovi 01–03', 'Noćno praćenje', 'Više tržišta', 'Izveštaj o prihodu'],
      },
      {
        title: 'Vodimo vaš tim',
        pageId: 'seo-consulting',
        who: 'Imate ljude, treba vam pravac',
        shape: 'STALNO · OBNAVLJA SE MESEČNO',
        barSelf: 28,
        barClient: 72,
        keyLeft: 'Indexa preporučuje',
        keyRight: 'vaš tim sprovodi',
        desc:
          'Za interne timove i agencije koje rade uz njih. Mi preporučujemo, vaš tim sprovodi, a zajedno odlučujemo koju strategiju slediti.',
        chips: ['Prioriteti plana', 'Pregled pre migracije', 'Nezavisni audit', 'Direktan pristup'],
      },
    ],
    laneCta: 'Više o konsaltingu',
  },

  results: {
    label: 'Rezultati',
    h2: 'Svaki broj ovde polazi od navedene početne vrednosti.',
    intro:
      '„+400% organskog saobraćaja“ nije rezultat. Četiristo posto od čega, u kom periodu, u poređenju sa kojom sezonom: to je rezultat. Svaka saradnja ispod pokazuje odakle je krenula.',
    cases: [
      {
        id: 'case-saas',
        sector: 'B2B SaaS · Danska · više tržišta',
        from: '584K',
        to: '885K',
        title: 'Vidljivost u pretrazi ponovo izgrađena na SaaS sajtu sa više tržišta',
        basis:
          'Impresije, šest meseci naspram prethodnih šest u Search Console-u. Klikovi 7,79K → 9,72K u istom poređenju. Prosečna pozicija 18,7 → 15,2.',
        spark: 'M0 40 L40 41 L72 39 L100 36 L128 28 L156 20 L188 11 L240 4',
      },
      {
        id: 'case-legal',
        sector: 'Advokatska kancelarija · regulisana delatnost · Čile',
        from: '19,8',
        to: '8,5',
        title: 'Sa druge na prvu stranu, uz 90% manji budžet za oglase',
        basis:
          'Prosečna pozicija, šest meseci naspram prethodnih šest u Search Console-u. Impresije 9,23K → 17,9K. Budžet za Google oglase smanjen za 90%, uz nepromenjen broj klijenata.',
        inverted: true,
        spark: 'M0 6 L34 10 L62 9 L92 16 L124 22 L158 28 L198 33 L240 36',
      },
      {
        id: 'case-food',
        sector: 'Hrana i nutricionizam · 6 tržišta · 95% izvoz',
        from: '0',
        to: '4',
        title: 'Prvi upiti iz pretrage za deset godina postojanja sajta',
        basis:
          'Upiti preko sajta u prva tri meseca nakon preuređenja, naspram osnove od nula upita za deset godina na internetu. Upiti i dalje stižu. Prosečna pozicija 13,4 na početku, 4,7 danas; mesečne impresije 1.472 → 2.330.',
        spark: 'M0 44 L48 44 L96 43 L132 38 L166 28 L196 18 L220 10 L240 4',
      },
    ],
    caseCta: 'Pročitajte ceo slučaj',
    featured: {
      sector: 'Prodavac dodataka za tešku mehanizaciju · Čile',
      title: 'Prosečna pozicija uz potpuno isključene Google oglase i očuvanu prodaju',
      from: '10,8',
      to: '5,9',
      label: 'Prosečna pozicija, uz potpuno isključene oglase i očuvanu prodaju.',
      note: 'Klikovi \u221214% u istom periodu: saobraćaj je opao i postao kvalifikovaniji, a budžet za oglase je ukinut.',
      basis: '6 meseci naspram prethodnih 6 · Search Console',
    },
    ai: {
      sourceBold: 'Google Search Console',
      source: ', funkcije generativne veštačke inteligencije',
      beta: 'BETA',
      who: 'ista saradnja kao slučaj 01 · klijent anonimizovan',
      stats: [
        { big: '84.951', unit: 'impresije unutar Google AI odgovora, 18. maj \u2013 4. dec 2026.' },
        { big: '168 \u2192 908', unit: 'dnevno, prvih trideset dana naspram poslednjih trideset' },
        { big: '94,8%', unit: 'tih pojavljivanja izvan domaćeg tržišta klijenta, u 210 zemalja' },
      ],
      chartLabel:
        'Dnevne impresije u Google funkcijama generativne veštačke inteligencije kroz 201 dan: oko 168 dnevno tokom prvog meseca, uz rast od kraja septembra do oko 908 dnevno krajem novembra i početkom decembra.',
      axis: ['18. maj', 'kraj septembra: prelom', '4. dec 2026.'],
      foot: 'Search Console prikazuje pojavljivanja samo u Google AI pregledima i AI režimu; ne govori ništa o ChatGPT-u ili Perplexity-ju, pa ni ovaj grafik. Svaka tačka iznad je jedan dan izvezenih podataka iz Search Console-a, ne procena.',
    },
  },

  tools: {
    label: 'SEO alati',
    h2: 'Sâm pravim alate koje koristim na vašem nalogu.',
    paras: [
      'Reportr je platforma za izveštavanje koju sam napravio i koju održavam. Postoji zato što me je izveštavanje po klijentu ranije koštalo radnog dana, a gotova rešenja su odgovarala na pitanja koja niko nije postavio.',
      'Na tome stoji reč „inženjering“ na ovoj stranici. Nije tvrdnja o metodologiji, to je proizvod na koji možete da se prijavite i koristite ga, bez obzira na to da li ćemo ikada raditi zajedno.',
    ],
    cta: 'Pogledajte Reportr',
    graphBar: 'graf entiteta: šta asistenti čitaju pre nego što vas citiraju',
    caps: [
      ['U vašem kodu', 'Next.js, WordPress, Shopify, HubSpot. Grana, izmena, vaš proces pregleda.'],
      [
        'U vašim podacima',
        'Search Console i GA4 preko API-ja, a ne preko interfejsa. Log fajlovi kada pitanje to zahteva.',
      ],
      [
        'U vašem procesu',
        'Zakazani obilasci, provera strukturiranih podataka, provera regresija pri svakoj objavi.',
      ],
      [
        'Na vašim tržištima',
        'Engleski, španski i srpski direktno. Sve ostalo uz izvornog govornika, nikada samo mašinski prevod.',
      ],
    ],
  },

  limits: {
    label: 'Granice',
    h2: 'Šta ne radim.',
    items: [
      'Ne garantujem pozicije. Niko ne može.',
      'Ne obećavam rokove kraće od jednog ciklusa obilaska: promene u indeksiranju traju nedeljama, a promene pozicija kvartalima.',
      'Ne objavljujem rezultat bez njegove početne vrednosti, niti krijem metrike koje su pale.',
      'Ako usluga ne odgovara vašem slučaju (programatski SEO bez potražnje iza njega, na primer), kažem vam to umesto da vam je prodam.',
      'Radim sa malo klijenata istovremeno, da bih posao radio sâm: u pravilu ne preuzimam više od šest odjednom.',
    ],
  },

  contact: {
    label: 'Kontakt',
    h2: 'Pošaljite mi sajt i problem.',
    body:
      'Dijagnostika je besplatna i bez obaveze. Dobićete iskrenu procenu da li je u pitanju tehnički problem, problem sadržaja, problem konkurencije ili problem koji ne vredi rešavati. Ako je ovo poslednje, reći ću vam; taj odgovor vas ne košta ništa i obojici štedi jednu ponudu. Ako posle toga radimo zajedno, kompletan audit se gradi na toj dijagnostici i uglavnom ga ne naplaćujem posebno.',
    email: 'sebastian@indexaseo.dev',
    linkedin: 'LinkedIn',
    copied: 'Adresa kopirana',
  },

  footer: {
    left: 'Indexa · Beograd, RS · ',
    regNumber: 'Matični broj 68602106',
    email: 'sebastian@indexaseo.dev',
    industriesLabel: 'Industrije',
    industries: [
      { id: 'case-saas', label: 'B2B SaaS' },
      { id: 'case-legal', label: 'Advokatske kancelarije' },
      { id: 'case-food', label: 'Hrana i nutricionizam' },
      { id: 'industry-ecommerce', label: 'E-trgovina' },
      { id: 'industry-machinery', label: 'Industrijske mašine' },
      { id: 'industry-education', label: 'Obrazovne ustanove' },
    ],
    allResults: 'Svi rezultati',
    companyLabel: 'Indexa',
    company: [
      { id: 'about', label: 'O meni' },
      { id: 'pricing', label: 'Koliko košta' },
      { id: 'blog', label: 'Blog' },
      { id: 'field-notes', label: 'Beleške sa terena' },
      { id: 'glossary', label: 'SEO rečnik' },
      { id: 'diagnosis', label: 'Besplatna dijagnostika' },
    ],
  },
};
