import type { Block, BlockPage } from '../types';

/* Serbian industry and company pages. Same block structure as en-blocks.ts;
   drafted for launch without a native review pass. */

const proofEmpty: Block = {
  kind: 'proof',
  label: 'dokazi',
  h2: 'Objavljene studije slučaja.',
  caseIds: [],
  empty: 'Iz ove industrije još nema objavljene studije slučaja.',
};

const scope = { label: 'Dogovorite obim posla', to: '#contact' };
const seeLike = { label: 'Pogledajte kako to izgleda', to: 'technical-seo' };

const industryEcommerce: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za e-trgovinu: tehnički SEO za prodavnice | Indexa',
    description:
      'Tehnički SEO za online prodavnice: facetirana navigacija, canonical oznake, strukturirani podaci o proizvodima i crawl budžet na velikim katalozima, primenjeno u vašem kodu.',
    ogTitle: 'SEO za e-trgovinu — katalog koji se crawl-uje, indeksira i razume',
    ogDescription: 'Filteri, paginacija, varijante, podaci o proizvodima i crawl budžet za online prodavnice.',
  },
  kicker: 'SEO za e-trgovinu',
  name: 'E-trgovina',
  h1: 'SEO za e-trgovinu koji katalog čini crawl-ovanim, indeksiranim i razumljivim.',
  sub: 'Filteri, paginacija, varijante, podaci o proizvodima i crawl budžet — tehnički problemi koje prodavnica sama sebi stvara dok raste.',
  schema: 'service',
  blocks: [
    proofEmpty,
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Da li ovo radi sa Shopify-jem, WooCommerce-om, VTEX-om ili prodavnicom rađenom po meri?',
          a: 'Da, ali se način primene menja. Na prodavnici rađenoj po meri, ili uz pristup kodu, ispravke stižu kao pull request-ovi. Na hostovanoj platformi neke stvari mogu da se menjaju temeljno, a druge ne; kontrola nad određenim parametrima ili nad robots.txt, na primer, zavisi od platforme. Dijagnoza unapred kaže šta je šta, umesto da obećava ono što platforma ne dozvoljava.',
        },
        {
          q: 'Treba li blokirati svaki filter?',
          a: 'Ne. Blokiranje svega gubi kombinacije sa stvarnom potražnjom, kao što su kategorija plus brend ili boja koje ljudi traže po imenu. Kriterijum je potražnja i stvarni crawl: kombinacije sa pretragama se indeksiraju pod čistim URL-om, a ostalo se rešava canonical oznakama, internim linkovanjem i, gde je prikladno, robots.txt-om.',
        },
        {
          q: 'Koliko je potrebno da velika prodavnica vidi promenu?',
          a: 'Promene u crawl-u i indeksiranju vide se u Search Console-u u roku od dve do četiri nedelje od trenutka kada ispravka stigne u produkciju, jer Google mora ponovo da prođe katalog, a na velikom to traje. Promene u saobraćaju i prodaji dolaze kasnije i mere se u odnosu na isti period prethodne godine. Ko obećava rezultate pre prvog ciklusa crawl-a, opisuje nešto drugo.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Povezano',
      items: [
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Detalji o tome šta tehnički rad obuhvata i kojim se redom radi.' },
        { id: 'programmatic-seo', title: 'Programatski SEO', blurb: 'Kada katalog ili podaci podržavaju stranice koje su zaista korisne.' },
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Kada prodavnica prodaje u više zemalja ili jezika.' },
      ],
    },
  ],
  ctaPrimary: scope,
  ctaSecondary: seeLike,
};

const industryMachinery: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za industrijske mašine | Indexa',
    description:
      'Tehnički SEO za proizvođače i distributere industrijskih mašina: stranice sa specifikacijama, višejezični katalozi i pretrage po modelu i rezervnom delu.',
    ogTitle: 'SEO za industrijske mašine — svaka mašina pronađena po modelu',
    ogDescription:
      'Tehnički listovi, rezervni delovi, višejezični katalozi i merljivi zahtevi za ponudu.',
  },
  kicker: 'SEO za industrijske mašine',
  name: 'Industrijske mašine',
  h1: 'SEO za industrijske mašine: svaka mašina pronađena po modelu.',
  sub: 'Tehničke stranice, katalozi sa stotinama modela, rezervni delovi i izvozna tržišta — za kupce koji pretražuju precizno i odlučuju polako.',
  schema: 'service',
  blocks: [
    proofEmpty,
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Da li ovo radi ako ne objavljujemo cene?',
          a: 'Da. Kod mašina većina kataloga ne objavljuje cenu, a pretraga radi isto: ljudi traže po modelu, kapacitetu ili primeni. Menja se to što rich rezultati zasnovani na ceni otpadaju, a cilj postaje da stranica uđe u poređenje i generiše zahtev za ponudu.',
        },
        {
          q: 'Šta je sa katalozima u PDF-u?',
          a: 'Zavisi od toga koliko se sadržaja oslanja na njih. PDF-ovi se indeksiraju, ali je web stranica sa specifikacijama kao tekstom bolja za pronalaženje i poređenje, a PDF ostaje kao dodatno preuzimanje. Najtraženije stavke se obično prve migriraju, a ne ceo katalog odjednom.',
        },
        {
          q: 'Treba li nam verzija po jeziku ako prodajemo u više zemalja?',
          a: 'Ako prodajete na tržištima sa različitim jezicima, pravilno izvedena verzija po jeziku sa hreflang oznakama obično daje bolje rezultate od jedne, ali samo tamo gde kupac zaista pretražuje na tom jeziku. Odlučuje se tržište po tržište na osnovu podataka o potražnji, a prevođenje svega iz navike se izbegava.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Povezano',
      items: [
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Detalji o tome šta tehnički rad obuhvata i kojim se redom radi.' },
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Kada katalog prodaje na više jezičkih tržišta odjednom.' },
        { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Kada već postoji tim, a nedostaje smer.' },
      ],
    },
  ],
  ctaPrimary: scope,
  ctaSecondary: seeLike,
};

const industryEducation: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za obrazovne institucije | Indexa',
    description:
      'Tehnički SEO za škole, koledže i univerzitete: stranice programa, upis, strukturirani podaci i migracije koje čuvaju rangiranje.',
    ogTitle: 'SEO za obrazovne institucije — svaki program pronađen',
    ogDescription:
      'Programi, upis, kampusi i upisni rokovi: arhitektura i tehnički SEO za sajtove obrazovnih institucija.',
  },
  kicker: 'SEO za obrazovne institucije',
  name: 'Obrazovne institucije',
  h1: 'SEO za obrazovne institucije: svaki program pronađen.',
  sub: 'Programi, upis, kampusi i upisni rokovi — veliki sajtovi, mnogo autora i vrhovi potražnje koji ne čekaju.',
  schema: 'service',
  blocks: [
    proofEmpty,
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Treba li poddomene fakulteta objediniti u jedan domen?',
          a: 'Zavisi. Poddomen po jedinici deli autoritet i znači da se na svakom radi posebno; objedinjavanje u foldere glavnog domena obično ga koncentriše. Ali migracija te veličine ima stvarne troškove i rizike, a ponekad je bolji potez urediti postojeće. Odlučuje se na osnovu podataka svakog poddomena, a ne po pravilu.',
        },
        {
          q: 'Šta je sa stranicama upisa iz prethodnih godina?',
          a: 'Bolja praksa je jedan stabilan URL po postupku, kao što su upis ili stipendije, sa sadržajem koji se ažurira svakog ciklusa, umesto nove stranice svake godine. Stare verzije koje već postoje preusmeravaju se na aktuelnu ili arhiviraju uz jasno obaveštenje, zavisno od toga imaju li sopstvenu vrednost.',
        },
        {
          q: 'Radi li ovo isto za školu kao za univerzitet?',
          a: 'Tehnički pristup je isti; razlikuju se razmera i ko odlučuje. Školi sa malim sajtom treba osnovno dobro urađeno: programi, upis i tačni podaci o kontaktu i lokaciji. Univerzitetu sa više kampusa i fakulteta potrebni su i arhitektura i pravilo upravljanja sajtom.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Povezano',
      items: [
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Detalji o tome šta tehnički rad obuhvata i kojim se redom radi.' },
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Kada sajt mora da privuče studente na više od jednog jezika.' },
        { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Kada već postoji web tim, a nedostaje smer.' },
      ],
    },
  ],
  ctaPrimary: scope,
  ctaSecondary: seeLike,
};

const industryLegal: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za advokate i advokatske kancelarije | Indexa',
    description:
      'SEO za advokate i advokatske kancelarije: jedna stranica po oblasti prakse, regulisana kategorija i objavljen slučaj sa polaznom osnovom.',
  },
  kicker: 'Industrija · Advokatske kancelarije',
  name: 'Advokatske kancelarije',
  h1: 'SEO za advokate i advokatske kancelarije.',
  sub: 'Ljudi koji traže advokata upoređuju malo opcija i odlučuju brzo. Moj posao je da se vaša kancelarija pojavi u tim pretragama, sa jednom stranicom po oblasti prakse i bez zavisnosti od plaćanja svakog klika.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'kako ljudi traže',
      h2: 'Regulisana kategorija i konkurenti koji kupuju iste klikove.',
      paras: [
        'Regulisana advokatska kancelarija obično pomoću Google Ads pokriva upite za koje se njen sajt ne rangira. To radi, i košta svakog meseca a ništa se ne akumulira.',
        'U ovoj kategoriji konkurenciju uglavnom čine druge kancelarije koje kupuju iste klikove, pa cena po upitu u oglasima vremenom raste umesto da pada. Organski rad je da se prestane iznajmljivati vidljivost koju bi sajt trebalo da poseduje.',
        'To je i regulisana kategorija, što ograničava šta se i kako sme reći. To dogovaram sa kancelarijom pre objavljivanja: brojke iz slučaja su javne, a detalji onoga što je objavljeno pripadaju klijentu.',
      ],
    },
    {
      kind: 'list',
      label: 'šta se menja',
      h2: 'Šta se menja u ovom sektoru.',
      items: [
        'Jedna stranica po oblasti prakse, svaka sa sopstvenom namerom pretrage.',
        'Stranice po gradovima samo tamo gde postoji potražnja, sa sopstvenim sadržajem, a ne šablon u kome je zamenjen grad.',
        'Vidljivi signali poverenja: biografije, članstvo u advokatskoj komori i recenzije.',
        'Google Business Profile za lokalne pretrage.',
        'Informativni i komercijalni upiti razdvojeni: prvi donose prikaze, drugi donose klijente.',
        'Polazna osnova u Search Console-u, da bi se izmerilo koliko troška za oglase može da prestane.',
      ],
    },
    {
      kind: 'proof',
      label: 'objavljen slučaj',
      h2: 'Jedan slučaj, sa svojim granicama.',
      intro: 'Kancelarija za odbranu u slučajevima vožnje pod dejstvom alkohola u Čileu. Brojke i njihove granice su na stranici slučaja.',
      caseIds: ['case-legal'],
    },
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Mogu li da prestanem da plaćam Google Ads?',
          a: 'U objavljenom slučaju kancelarija je smanjila trošak za 90% uz održan broj upita. Ta brojka je klijentova: nisam je ja merio, i ne obećavam je za vašu kancelariju. Zavisi od konkurencije i od polazne tačke.',
        },
        {
          q: 'Koliko je potrebno da se nešto vidi?',
          a: 'Tehničke izmene se crawl-uju za dve do četiri nedelje. Rangiranje dolazi kasnije: jedan do dva kvartala pre nego što poređenje vredi napraviti.',
        },
        {
          q: 'Zašto je CTR pao u slučaju?',
          a: 'Zato što su se prikazi skoro udvostručili: kancelarija je počela da se pojavljuje za šire upite, uključujući informativne, na koje se ne klika. To je objavljeno u tabeli, a ne izostavljeno.',
        },
        {
          q: 'Šta sme da se objavi na sajtu advokatske kancelarije?',
          a: 'Profesija ima sopstvena ograničenja oglašavanja. Pregledam ih sa vama pre nego što išta napišem; poslednja reč o tome šta sme da se kaže pripada kancelariji.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Usluge koje podržavaju ovaj rad',
      items: [
        { id: 'local-seo', title: 'Lokalni SEO', blurb: 'Stranice po oblasti prakse i gradu, i Google Business Profile.' },
        { id: 'audit-seo', title: 'SEO audit', blurb: 'Dijagnoza koja određuje šta se prvo popravlja.' },
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Temelji na kojima stoji svaka stranica oblasti prakse.' },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  ctaSecondary: { label: 'Pogledajte slučaj advokatske kancelarije', to: 'case-legal' },
};

const industrySaas: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za B2B SaaS na više tržišta | Indexa',
    description:
      'SEO za B2B SaaS sa više tržišta: hreflang, namera pretrage po tržištu i vidljivost u AI odgovorima, uz objavljen slučaj.',
  },
  kicker: 'Industrija · B2B SaaS',
  name: 'B2B SaaS',
  h1: 'SEO za B2B SaaS koji prodaje na više tržišta.',
  sub: 'Proizvod na više jezika puca u instalaciji: povratni linkovi, kodovi regiona, canonical oznake. Dijagnostikujem, ispravljam i merim uporedivim periodima.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'kako ljudi traže',
      h2: 'Sadržaj je bio tu. Nije držao signal koja stranica pripada kom tržištu.',
      paras: [
        'SaaS koji opslužuje osam jezičkih tržišta iz jedne kodne baze obično ima lokalizovan sadržaj i stranice na mestu. Ono što otkazuje je skup signala koji Google-u kaže koja stranica pripada kom tržištu.',
        'U objavljenom slučaju dve greške su napravile gotovo svu štetu: jedan locale je deklarisao kod regiona koji nije ispravan, a drugi je imao kosu crtu na kraju sa jedne strane para, a sa druge ne. Povratni linkovi se nisu razrešavali, a hreflang se poštuje samo kada svaka stranica u klasteru pokazuje na sve ostale.',
        'Vidljiv simptom je onaj koji klijenti obično prijavljuju: posetioci koji završe na pogrešnoj jezičkoj verziji i lokalizovane stranice koje se ne rangiraju na tržištu za koje su pisane.',
      ],
    },
    {
      kind: 'list',
      label: 'šta se menja',
      h2: 'Šta se menja u ovom sektoru.',
      items: [
        'Hreflang klaster koji se validira u oba smera, proveren posle svake izmene.',
        'Ispravni kodovi jezika i regiona i jedna politika kose crte na kraju.',
        'Namera pretrage po tržištu, a ne prevedene ključne reči.',
        'Kanibalizacija između locale-a: dva vaša tržišta se takmiče za isti upit.',
        'Stranice proizvoda i poređenja koje se čitaju bez JavaScript-a.',
        'Merenje vidljivosti u Google-ovim AI funkcijama, sa deklarisanom granicom.',
      ],
    },
    {
      kind: 'proof',
      label: 'objavljen slučaj',
      h2: 'Jedan slučaj, sa svojim granicama.',
      intro: 'B2B SaaS u Danskoj, sa osam tržišta.',
      caseIds: ['case-saas'],
    },
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Podfolderi, poddomeni ili odvojeni domeni?',
          a: 'Podfolderi za skoro sve, jer se autoritet deli na celom sajtu. Domeni po zemlji imaju smisla kada postoji stvarno pravno ili operativno razdvajanje po tržištu. Odgovor zavisi od onoga što već postoji, a migracija između njih je poseban projekat.',
        },
        {
          q: 'Da li je ispravka hreflang-a bila jedini uzrok poboljšanja?',
          a: 'Ne izdvajam je kao jedini uzrok. Klijent je u istom periodu lansirao proizvod i objavljivao sadržaj, a nijedan SEO rad na živom sajtu nije kontrolisan eksperiment. Može se reći da je klaster bio pokvaren, da je ispravka primenjena i da je oporavak došao posle.',
        },
        {
          q: 'Šta je sa prihodom?',
          a: 'Search Console prijavljuje prikaze, klikove i poziciju, a ne vrednost tih klikova. Nemam komercijalne podatke klijenta da bih ih objavio.',
        },
        {
          q: 'Mogu li da proverim brojke?',
          a: 'Klijent je anonimizovan na sopstveni zahtev. Možete me pitati za periode poređenja, koji su deklarisani, i proveriti da li se poklapaju.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Usluge koje podržavaju ovaj rad',
      items: [
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'hreflang, namera po tržištu i migracije između locale-a.' },
        { id: 'ai-visibility', title: 'AI vidljivost', blurb: 'Isti rad je izvor panela Google-ovih AI funkcija.' },
        { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Za produktni tim koji sam sprovodi.' },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  ctaSecondary: { label: 'Pogledajte SaaS slučaj', to: 'case-saas' },
};

const industryFood: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO za izvoznike hrane i nutricionizma | Indexa',
    description:
      'SEO za kompanije iz oblasti hrane i nutricionizma koje izvoze: prvi upiti iz pretrage nakon deset godina sajta, sa polaznom osnovom i granicama.',
  },
  kicker: 'Industrija · Hrana i nutricija',
  name: 'Hrana i nutricija',
  h1: 'SEO za kompanije iz oblasti hrane i nutricionizma koje izvoze.',
  sub: 'Kada 95% prihoda dolazi van domaćeg tržišta, potražnja već postoji i opslužuje se drugim kanalima. Posao je da se sajt pojavi tamo gde kupci već traže.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'kako ljudi traže',
      h2: 'Kupci koji traže i sajt koji nije u rezultatima.',
      paras: [
        'Izvoznik sa šest tržišta opslužuje svoju potražnju u potpunosti kanalima koji nisu web sajt. To je situacija u kojoj rad na pretrazi ima najjasniji argument: kupci postoje i traže.',
        'U objavljenom slučaju kompanija nikada nije radila SEO. Sajt je bio na mreži deset godina, bio je indeksiran i nije doneo nijedan upit iz pretrage. Polazna osnova nije bila niska: bila je nula.',
        'Šest tržišta su Čile, Tajland, Južna Koreja, Australija, Italija i Brazil. Srpski, engleski i španski radim direktno; ostalo, sa izvornim recenzentom za tekst.',
      ],
    },
    {
      kind: 'list',
      label: 'šta se menja',
      h2: 'Šta se menja u ovom sektoru.',
      items: [
        'Istraživanje namere po tržištu, a ne prevedena lista ključnih reči.',
        'URL i jezička arhitektura osmišljena za više tržišta odjednom.',
        'Stranice proizvoda i kategorija koje odgovaraju na ono što međunarodni kupac pita.',
        'Strukturirani podaci za proizvod i organizaciju.',
        'Merenje mesečnim prosecima kada periodi nisu jednake dužine.',
        'Upiti se broje sa samog sajta, sa klijentovim sopstvenim evidencijama kao izvorom.',
      ],
    },
    {
      kind: 'proof',
      label: 'objavljen slučaj',
      h2: 'Jedan slučaj, sa svojim granicama.',
      intro: 'Izvoznik hrane i nutricionizma, sa šest tržišta.',
      caseIds: ['case-food'],
    },
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Koliko upita mogu da očekujem?',
          a: 'Ne obećavam to. Četiri upita za tri meseca, od polazne osnove nula, dokaz su da kanal postoji na sajtu na kome to nikada nije pokazano. Nisu dokaz uspostavljenog kanala.',
        },
        {
          q: 'Zašto objavljujete mesečne proseke, a ne ukupne vrednosti?',
          a: 'Zato što dva perioda nisu iste dužine, a poređenje dužeg sa kraćim naduvava prividnu promenu. Mesečna brojka je poređenje koje se drži.',
        },
        {
          q: 'Da li radi na tržištima kao što su Tajland ili Južna Koreja?',
          a: 'Arhitektura i istraživanje su isti rad na bilo kom jeziku. Menja se to što tekst pregleda neko ko govori taj jezik, a navodim koji je deo pregledao ko.',
        },
        {
          q: 'Kako se broje upiti?',
          a: 'Preko samog sajta, koje beleži klijent. Search Console ne prijavljuje kontakt upite, a nisam proveravao njihov CRM.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Usluge koje podržavaju ovaj rad',
      items: [
        { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Šest izvoznih tržišta, pa je međunarodni rad podržao ovaj.' },
        { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Obnova sajta počela je od temelja.' },
        { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Smer za tim koji sam sprovodi.' },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  ctaSecondary: { label: 'Pogledajte slučaj hrane', to: 'case-food' },
};

const about: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'O meni: Sebastián Contreras, tehnički SEO | Indexa',
    description:
      'Sebastián Contreras, građevinski inženjer, radi tehnički i međunarodni SEO na srpskom, engleskom i španskom. Jedna osoba dijagnostikuje, sprovodi i izveštava.',
  },
  kicker: 'O meni',
  name: 'O meni',
  h1: 'Ja sam Sebastián Contreras. Bavim se tehničkim SEO-om.',
  sub: 'Građevinski sam inženjer, Čileanac, i živim u Srbiji. Indexa je jedna osoba: ko razgovara sa vama taj dijagnostikuje, ispravlja i izveštava.',
  schema: 'about',
  blocks: [
    {
      kind: 'prose',
      label: 'ko',
      h2: 'Ko radi posao.',
      paras: [
        'Obrazovanje imam iz građevinarstva, na Univerzitetu u Valparaísu. Radim sa klijentima na više tržišta, uglavnom u tehničkim i regulisanim sektorima: pravo, SaaS, nutricionizam i izvoz.',
        'Radim direktno na srpskom, engleskom i španskom. Klijenti sa kojima sam radio su u Čileu, Danskoj i Australiji.',
        'Imam šest godina iskustva u SEO-u. Sertifikovan sam u SEMrush-u i HubSpot-u, u on-page i tehničkom SEO-u, i od Google-a za Google Ads.',
        'Vodio sam više od deset stalnih klijenata na međunarodnim tržištima.',
      ],
    },
    {
      kind: 'steps',
      label: 'kako radim',
      h2: 'Četiri pravila koja se ne menjaju.',
      items: [
        { t: 'Jedna osoba', b: 'Nema account menadžera ni primopredaje. Ko je na pozivu, taj pravi izmenu.' },
        {
          t: 'Sprovedeno, a ne preporučeno',
          b: 'Rezultat audita je primenjena i proverena izmena, ili skup izmena spreman za primenu. Ako treba kod ili automatizacija, pravim ih sam.',
        },
        {
          t: 'Granice na vidiku',
          b: 'Kažem šta usluga ne pokriva i na kojim tržištima još nemam klijente.',
        },
        {
          t: 'Brojke sa svojom osnovom',
          b: 'Jednaki periodi, polazna osnova i metrike koje su pale. Bez procenata od nule.',
        },
      ],
    },
    {
      kind: 'chips',
      label: 'sertifikati',
      h2: 'Iskustvo i sertifikati.',
      intro: 'Šest godina bavljenja SEO-om, sa sertifikatima u alatima sa kojima radim.',
      items: [
        '6 godina iskustva',
        'SEMrush · on-page i tehnički SEO',
        'HubSpot · on-page i tehnički SEO',
        'Google Ads · sertifikat Google-a',
      ],
    },
    {
      kind: 'chips',
      label: 'platforme i tržišta',
      h2: 'Gde sam radio.',
      intro:
        'Radio sam sa WordPress-om, Shopify-jem, HubSpot-om, Webnode-om i Squarespace-om, između ostalog. Tržišta sa klijentima su Čile, Danska i Australija; slučaj hrane pokriva i Tajland, Južnu Koreju, Italiju i Brazil.',
      items: [
        'WordPress',
        'Shopify',
        'HubSpot',
        'Webnode',
        'Squarespace',
        'Čile',
        'Danska',
        'Australija',
        'Srpski',
        'Engleski',
        'Španski',
      ],
    },
    {
      kind: 'list',
      label: 'granice',
      h2: 'Šta ne radim.',
      items: [
        'Ne garantujem rangiranje. Niko ne može.',
        'Ne obećavam rokove kraće od ciklusa crawl-a: promene indeksiranja traju nedeljama, a promene rangiranja kvartalima.',
        'Ne objavljujem rezultat bez polazne osnove niti krijem metrike koje su pale.',
        'Ako usluga ne važi za vaš slučaj (programatski SEO bez potražnje iza njega, na primer), kažem vam to umesto da je prodajem.',
        'Radim sa malo klijenata istovremeno, da bih posao radio sam: uglavnom ne preuzimam više od šest odjednom.',
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  ctaSecondary: { label: 'Pogledajte slučajeve', to: 'results' },
};

const pricing: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'Cena SEO optimizacije u Srbiji: od čega zavisi | Indexa',
    description:
      'Koliko košta SEO optimizacija sajta u Srbiji? Cena zavisi od veličine sajta: sajt od 20 i sajt od 2.000 stranica ne rade se isto. Kako dajem ponudu.',
  },
  kicker: 'Ponuda',
  name: 'Koliko košta',
  h1: 'Cena SEO optimizacije u Srbiji: koliko košta i od čega zavisi.',
  sub: 'Cena SEO agencije zavisi od sajta, a ne od cenovnika. Ovo je ono što je pomera i kako dajem ponudu.',
  schema: 'page',
  blocks: [
    {
      kind: 'list',
      label: 'šta pomera cenu',
      h2: 'Šta pomera cenu.',
      items: [
        'Veličina i stanje sajta: sajt od 30 stranica i sajt od 30.000 stranica ne rade se isto.',
        'Konkurencija u sektoru: za neke pretrage se bori nekoliko igrača, za druge desetine.',
        'Tržišta i jezici: svako tržište dodaje ključne reči, sadržaj i tehnički pregled.',
        'Ko sprovodi: neke cene pokrivaju izveštaje, a druge izmene na sajtu. Ja pravim izmene.',
      ],
    },
    {
      kind: 'table',
      label: 'veličina sajta',
      h2: 'Isti posao, različita veličina.',
      intro: 'Isti pregled na tri sajta različite veličine. Brojevi stranica su ilustracija, ne cenovnik.',
      head: ['Veličina sajta', 'Šta se menja', 'Šta to znači za ponudu'],
      rows: [
        [
          'Oko 20 stranica',
          'Pregled ide stranicu po stranicu; tehnički problemi se retko ponavljaju.',
          'Mali obim, često jedan ograničen posao.',
        ],
        [
          'Oko 200 stranica',
          'Šabloni i dupliran sadržaj; struktura linkova i indeksiranje postaju pitanje.',
          'Obim se određuje po grupama stranica, ne po jednoj.',
        ],
        [
          '2.000 stranica i više',
          'Problemi se množe po šablonu: kanonizacija, filteri, paginacija. Ručna provera nije realna.',
          'Rad ide kroz skripte i uzorke; obim i trajanje rastu.',
        ],
      ],
      basis:
        'Veličine su ilustracija, ne cenovnik. Stvarni obim određuje besplatna dijagnostika, a cena dolazi tek posle nje.',
    },
    {
      kind: 'list',
      label: 'vrste angažmana',
      h2: 'Tri načina rada, tri načina davanja ponude.',
      intro:
        'Cena zavisi i od vrste angažmana: posao sa datumom završetka, stalni u kome ja vodim pretragu, ili konsalting u kome vaš tim sprovodi.',
      items: [
        'Rešavamo jednu stvar: definisan problem, fiksan obim i datum isporuke. Ponuda po poslu.',
        'Vodimo mi: stalno, bez datuma završetka i sa minimalnim ugovorom od 12 meseci. Preuzimamo organsku pretragu.',
        'Usmeravamo vaš tim: konsalting. Mi preporučujemo, vaš tim sprovodi, a zajedno odlučujemo koju strategiju slediti.',
      ],
    },
    {
      kind: 'steps',
      label: 'kako dajem ponudu',
      h2: 'Kako dajem ponudu.',
      intro: 'Budite nepoverljivi prema svakoj ceni datoj bez viđenja sajta, uključujući moju.',
      items: [
        { t: 'Besplatna dijagnostika', b: 'Pregledam sajt i kažem vam šta vidim. Ne košta ništa.' },
        { t: 'Obim', b: 'Definišem šta se radi, kojim redom i šta ostaje van.' },
        { t: 'Predlog', b: 'Tek tada dobijate cenu, sa obimom u pisanom obliku.' },
        {
          t: 'Audit po meri',
          b: 'Ako radimo zajedno, kompletan audit se gradi na dijagnozi, i uglavnom ga ne naplaćujem posebno.',
        },
      ],
    },
    {
      kind: 'faq',
      label: 'pitanja',
      h2: 'Pitanja koja se prva postavljaju.',
      items: [
        {
          q: 'Koliko košta SEO optimizacija sajta?',
          a: 'Ne mogu da kažem broj bez viđenja sajta. Sajt od 20 stranica i sajt od 2.000 stranica nisu isti posao, pa ni ista cena. Besplatna dijagnostika daje obim, a cena dolazi tek uz ponudu.',
        },
        {
          q: 'Zašto ne objavljujete cene?',
          a: 'Zato što cena zavisi od sajta, sektora i toga ko sprovodi, a javni cenovnik bi dao broj koji ne opisuje vaš slučaj. Više volim da prvo vidim sajt.',
        },
        {
          q: 'Šta uključuje dijagnostika i da li košta nešto?',
          a: 'Besplatna je. Pregledam sajt i kažem vam šta vidim: da li je tehnički problem, problem sadržaja, problem konkurencije ili problem koji ne vredi rešavati. Ako je ovo poslednje, kažem vam.',
        },
        {
          q: 'Naplaćujete li audit?',
          a: 'Dijagnostika je besplatna. Ako radimo zajedno, kompletan audit se gradi na toj osnovi i uglavnom ga ne naplaćujem posebno.',
        },
        {
          q: 'Zašto konsalting košta više po satu?',
          a: 'Zato što su sati proizvod: procena primenjena na vašu konkretnu situaciju, koja ne može da se objedini niti rasporedi. Vaš tim zadržava znanje.',
        },
        {
          q: 'Mogu li da počnem sa nečim malim?',
          a: 'Da. Većina počinje sa ograničenim problemom, što je najjeftiniji način da se sazna da li vredim.',
        },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
};

const diagnosis: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'Besplatna SEO dijagnostika | Indexa',
    description:
      'Zatražite besplatnu SEO dijagnostiku: pregledam vaš sajt i kažem vam šta vidim, i da li ima smisla da radimo zajedno. Bez obaveze.',
  },
  kicker: 'Dijagnostika',
  name: 'Besplatna dijagnostika',
  h1: 'Zatražite besplatnu SEO dijagnostiku.',
  sub: 'Recite mi nešto o svom sajtu. Proverim osnovno i odgovorim sam, sa onim što vidim i da li ima smisla da radimo zajedno.',
  schema: 'page',
  blocks: [
    {
      kind: 'prose',
      label: 'bez troška',
      h2: 'Dijagnostika je besplatna.',
      paras: [
        'Ako kasnije radimo zajedno, kompletan audit se gradi na toj osnovi, i uglavnom ga ne naplaćujem posebno.',
        'Dobićete pošteno čitanje toga da li je u pitanju tehnički problem, problem sadržaja, problem konkurencije ili problem koji ne vredi rešavati. Ako je ovo poslednje, kažem vam. Taj odgovor vas ne košta ništa i štedi nam obojici predlog.',
      ],
    },
    {
      kind: 'steps',
      label: 'šta sledi',
      h2: 'Šta se dešava nakon što mi pišete.',
      items: [
        { t: 'Pregledam sajt', b: 'Crawl, Search Console ako mi date pristup i ono što Google vidi.' },
        {
          t: 'Kažem vam šta vidim',
          b: 'Da li je tehnički problem, problem sadržaja, problem konkurencije ili ne vredi rešavati.',
        },
        {
          t: 'Definišem obim',
          b: 'Ako ima smisla da radimo zajedno, obim se unosi u pisani oblik pre svake cene, a kompletan audit se gradi na dijagnozi.',
        },
      ],
    },
    {
      kind: 'list',
      label: 'šta mi pomaže da znam',
      h2: 'Šta mi pomaže da znam.',
      intro: 'Navedite to u poruci i odgovoriću brže.',
      items: [
        'Adresa sajta i platforma na kojoj je napravljen.',
        'Na kojim tržištima i jezicima želite da se pojavite.',
        'Da li danas plaćate Google Ads i koliko vaše poslovanje zavisi od toga.',
        'Da li je nedavno bilo migracije ili promene platforme.',
      ],
    },
  ],
  ctaPrimary: { label: 'Pišite mi', to: '#contact' },
};

const fieldNotes: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'Beleške sa terena: SEO beleške, rečnik i vodiči | Indexa',
    description:
      'Radne beleške, rečnik i članci o tehničkom i međunarodnom SEO-u, koje piše osoba koja radi posao.',
  },
  kicker: 'Beleške sa terena',
  name: 'Beleške sa terena',
  h1: 'Beleške sa terena: SEO objašnjen iz rada.',
  sub: 'Beleške o tome šta proveravam na stvarnim sajtovima, rečnik i članci. Sve piše ista osoba koja radi posao.',
  schema: 'collection',
  blocks: [
    {
      kind: 'cards',
      label: 'beleške',
      h2: 'Beleške sa terena i reference.',
      intro: 'Svaka beleška polazi od stvarnog rada ili od pitanja koje se prvo postavlja.',
      items: [
        {
          tag: 'Beleška sa terena',
          title: 'Kada CTR pada a rezultat se poboljšava',
          blurb: 'Tri slučaja, isto objašnjenje.',
          id: 'note-ctr',
        },
        {
          tag: 'Rečnik',
          title: 'SEO rečnik od A do Ž',
          blurb: 'Jedan termin po unosu, sa kratkom definicijom.',
          id: 'glossary',
        },
        {
          tag: 'Slučajevi',
          title: 'Slučajevi sa deklarisanom polaznom osnovom',
          blurb: 'Svaka brojka sa svojim periodom i metrikama koje su pale.',
          id: 'results',
        },
        {
          tag: 'Ponuda',
          title: 'Koliko košta SEO agencija u Srbiji',
          blurb: 'Od čega zavisi cena i kako se daje ponuda.',
          id: 'pricing',
        },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  ctaSecondary: { label: 'Idi na rečnik', to: 'glossary' },
};

const noteCtr: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'Kada CTR pada a rezultat se poboljšava | Beleške sa terena | Indexa',
    description:
      'Zašto CTR može da padne dok se prikazi, klikovi i pozicija poboljšavaju, sa tri objavljena slučaja i njihovom polaznom osnovom.',
  },
  kicker: 'Beleška sa terena',
  name: 'Kada CTR pada a rezultat se poboljšava',
  h1: 'Kada CTR pada a rezultat se poboljšava.',
  sub: 'Tri slučaja objavljena na ovom sajtu pokazuju pad CTR-a. U sva tri rezultat se poboljšao. Te dve stvari su spojive, a razumevanje zašto je prvo što treba uraditi pri čitanju izveštaja iz Search Console-a.',
  schema: 'article',
  blocks: [
    {
      kind: 'table',
      label: 'tri slučaja',
      h2: 'Tri slučaja, isto objašnjenje.',
      head: ['Slučaj', 'Prikazi', 'CTR'],
      rows: [
        ['B2B SaaS · Danska', '584K → 885K', '1,3% → 1,1%'],
        ['Advokatska kancelarija · Čile', '9,23K → 17,9K', '3,3% → 2,0%'],
        ['Hrana · 6 tržišta (mesečni prosek)', '1.472 → 2.330', '4,9% → 3,6%'],
      ],
      basis:
        'Osnova svake brojke: Search Console, uporedivi periodi, kako je deklarisano na stranici svakog slučaja.',
    },
    {
      kind: 'prose',
      label: 'šta je to',
      h2: 'Šta je CTR.',
      paras: [
        'CTR je broj klikova podeljen brojem prikaza. Ako prikazi rastu brže od klikova, CTR pada iako i klikovi rastu. To je aritmetika, a ne znak pogoršanja.',
      ],
    },
    {
      kind: 'prose',
      label: 'zašto se dešava',
      h2: 'Zašto se dešava.',
      paras: [
        'Kada sajt počne da se rangira, pojavljuje se za mnogo više upita: širih, informativnijih i na nižim pozicijama na kojima skoro niko ne klikne. Ti upiti dodaju prikaze i jedva klikove, i prosek pada.',
      ],
    },
    {
      kind: 'prose',
      label: 'kada je loše',
      h2: 'Kada je to loš znak.',
      paras: [
        'CTR koji pada uz nepromenjene prikaze bio bi problem: znači da naslov ili opis više ne ubeđuju, ili se pojavio rich rezultat koji odnosi klik. Zato nije dovoljno gledati samo CTR. Mora se čitati zajedno sa prikazima i pozicijom.',
      ],
    },
    {
      kind: 'prose',
      label: 'šta radim',
      h2: 'Šta radim kada to čitam.',
      paras: [
        'Razdvajam upite po nameri. Komercijalni su oni koji donose klijente, i tu gledam poziciju i klikove. Informativni donose prikaze i malo drugo. Opšti prosek meša to dvoje.',
      ],
    },
    {
      kind: 'prose',
      label: 'zašto to objavljujem',
      h2: 'Zašto to objavljujem.',
      paras: [
        'Priča o uspehu koja prijavljuje samo metrike koje su porasle nije izveštavanje. Ako vidite onu koja ne prikazuje CTR, pitajte o tome.',
      ],
    },
    {
      kind: 'cards',
      label: 'slučajevi',
      h2: 'Slučajevi',
      items: [
        { tag: 'Slučaj 01', title: 'B2B SaaS · Danska', blurb: 'Prikazi 584K → 885K.', id: 'case-saas' },
        { tag: 'Slučaj 02', title: 'Advokatska kancelarija · Čile', blurb: 'Pozicija 19,8 → 8,5.', id: 'case-legal' },
        { tag: 'Slučaj 03', title: 'Hrana i nutricija', blurb: '0 → 4 upita za tri meseca.', id: 'case-food' },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  crumb: { id: 'field-notes', label: 'Beleške sa terena' },
};

const glossary: BlockPage = {
  locale: 'sr',
  meta: {
    title: 'SEO rečnik: pojmovnik od A do Ž | Indexa',
    description:
      'Rečnik tehničkog i međunarodnog SEO-a: canonical, hreflang, indeksiranje, CTR, Core Web Vitals i drugo, sa kratkim definicijama.',
  },
  kicker: 'Rečnik',
  name: 'SEO rečnik',
  h1: 'SEO rečnik od A do Ž.',
  sub: 'Jedan termin po unosu, sa kratkom definicijom i bez suvišnog žargona.',
  schema: 'page',
  blocks: [
    {
      kind: 'glossary',
      label: 'termini',
      h2: 'Termini',
      items: [
        { term: 'Prosečna pozicija', def: 'Prosek pozicije sajta kroz sve upite za koje se prikazao. Nije rang jednog termina.' },
        { term: 'Polazna osnova', def: 'Merenje urađeno pre izmene, sa kojim se rezultat poredi. Deklariše se sa svojim periodima i izvorom.' },
        {
          term: 'Kanibalizacija',
          def: 'Dve stranice istog sajta koje se takmiče za isti upit, pa se nijedna ne rangira dobro. Na sajtovima sa više tržišta dešava se između locale-a.',
        },
        {
          term: 'Canonical',
          def: 'Signal koji kaže koja je željena verzija stranice kada postoje duplikati. Ne bi trebalo da pokazuje na redirekciju.',
        },
        {
          term: 'Core Web Vitals',
          def: 'Tri metrike iskustva stranice (učitavanje, interaktivnost i vizuelna stabilnost) koje se bolje mere terenskim podacima nego laboratorijskim testovima.',
        },
        { term: 'Crawl', def: 'Putanja kojom pretraživač prolazi kroz stranice sajta prateći linkove i sitemap-ove.' },
        {
          term: 'Crawl budžet',
          def: 'Broj stranica koje je Google spreman da prođe na sajtu u nekom periodu. Važan je na velikim sajtovima ili sajtovima sa mnogo generisanih stranica.',
        },
        {
          term: 'CTR',
          def: 'Procenat prikaza koji se završi klikom. Može da padne kada se sajt pojavi za šire upite, iako klikovi rastu.',
        },
        {
          term: 'hreflang',
          def: 'Oznaka koja povezuje verzije stranice na različitim jezicima ili u različitim regionima. Poštuje se samo ako svaka stranica u klasteru pokazuje na sve ostale.',
        },
        { term: 'Prikazi', def: 'Broj puta koliko se stranica pojavila u rezultatu pretrage, bez obzira da li je kliknuta.' },
        {
          term: 'Indeksiranje',
          def: 'Proces kojim Google čuva stranicu da bi mogao da je prikaže u rezultatima. Biti prođen crawl-om nije isto što i biti indeksiran.',
        },
        { term: '301 redirekcija', def: 'Trajno preusmeravanje sa jednog URL-a na drugi. Koristi se u migracijama da bi se sačuvalo ono što je zarađeno.' },
        { term: 'Search Console', def: 'Google-ov besplatan alat koji prijavljuje prikaze, klikove, poziciju i pokrivenost indeksiranja sajta.' },
        {
          term: 'Namera pretrage',
          def: 'Ono što pretraživač želi da postigne: da nauči, da uporedi ili da angažuje. Ne prevodi se reč po reč između jezika.',
        },
        { term: 'SERP', def: 'Stranica sa rezultatima pretraživača za neki upit.' },
        { term: 'Sitemap', def: 'Fajl koji navodi URL-ove koje želite da pretraživač prođe.' },
        {
          term: 'Strukturirani podaci',
          def: 'Oznaka (schema.org) koja deklariše šta je stranica ili organizacija, da bi je pretraživači i asistenti čitali bez tumačenja.',
        },
      ],
    },
  ],
  ctaPrimary: { label: 'Besplatna dijagnostika', to: 'diagnosis' },
  crumb: { id: 'field-notes', label: 'Beleške sa terena' },
};

export const srBlocks = {
  'industry-ecommerce': industryEcommerce,
  'industry-machinery': industryMachinery,
  'industry-education': industryEducation,
  'industry-legal': industryLegal,
  'industry-saas': industrySaas,
  'industry-food': industryFood,
  about: about,
  pricing: pricing,
  diagnosis: diagnosis,
  'field-notes': fieldNotes,
  'note-ctr': noteCtr,
  glossary: glossary,
} as const;
