import type { ServicePage } from '../types';

/* Serbian counterparts of the audit, local SEO, AI visibility and Santiago
   pages. Same shape as the English files, so ServicePageView renders both.
   Drafted for launch without a native review pass; the brand voice document
   asks for one before these are treated as final. */

const seoAudit: ServicePage = {
  locale: 'sr',
  meta: {
    title: 'SEO audit u Čileu: dijagnoza koja se završava izmenama | Indexa',
    description:
      'SEO audit u Čileu: crawl, Search Console, logovi i renderovanje, sa izmenama poređanim po prioritetu, a ne samo spiskom nalaza.',
  },
  kicker: '01 · SEO audit',
  name: 'SEO audit',
  h1: 'SEO audit u Čileu: dijagnoza koja se završava izmenama.',
  sub: 'Crawl, Search Console, logovi i renderovani sajt, pročitani za nedelju dana. Rezultat je niz izmena po prioritetu, a ne tabela nalaza.',
  ctaPrimary: 'Besplatna dijagnostika',
  ctaSecondary: 'Šta uključuje',
  ctaPrimaryTo: 'diagnosis',
  panel: {
    file: 'audit',
    fileNote: '· redosled ispravljanja',
    chip: 'redosled',
    foot: 'Nalazi utiču jedni na druge: ako se interno linkovanje popravi pre canonical oznaka, linkovanje se radi dvaput. Zato je rezultat poređan redom.',
    lines: [
      { n: '01', g: '+', t: 'indeksiranje i integritet canonical oznaka', k: 'add' },
      { n: '02', g: '+', t: 'arhitektura i interno linkovanje', k: 'add' },
      { n: '03', g: '+', t: 'renderovanje i Core Web Vitals', k: 'add' },
      { n: '04', g: ' ', t: 'kozmetičke stavke: poslednje, ili nikako' },
    ],
  },
  what: {
    label: 'šta je to',
    h2: 'Šta je, a šta nije.',
    paras: [
      'Prethodna dijagnostika je besplatna. SEO audit je uređeno čitanje razloga zbog kojih se vaš sajt ne pojavljuje tamo gde bi trebalo: da li Google može da dođe do vaših stranica, koju verziju smatra kanonskom, šta razume o svakoj od njih i kakvu potražnju na pretrazi ne hvatate.',
      'Dijagnoza je jeftin deo. Crawl, Search Console, logovi i renderovani DOM za nedelju dana pokažu šta nije u redu. Dugo traje odluka šta prvo popraviti, jer nalazi utiču jedni na druge.',
      'Većina audita se završava tabelom nalaza, a nalazi u njoj ostaju jer nijedna strana ne vodi primenu. Ovaj se završava primenjenom i proverenom izmenom, ili skupom izmena koje vaš programer može da primeni bez pitanja šta sam mislio.',
    ],
  },
  does: {
    label: 'obim',
    h2: 'Šta posao zaista obuhvata.',
    intro:
      'Sve ovo je uključeno u svaki angažman. Ništa nije dodatak, i ništa od toga samo po sebi nije razlog da se bilo koga angažuje.',
    tiles: [
      { ix: '01.1', label: 'Crawl celog sajta i pokrivenost u Search Console-u' },
      { ix: '01.2', label: 'Indeksiranje: šta je unutra, šta nije i zašto' },
      { ix: '01.3', label: 'Canonical oznake, duplikati i redirekcije' },
      { ix: '01.4', label: 'Arhitektura i interno linkovanje' },
      { ix: '01.5', label: 'Renderovanje i zavisnost od JavaScript-a' },
      { ix: '01.6', label: 'Brzina i Core Web Vitals u terenskim podacima' },
      { ix: '01.7', label: 'Istraživanje ključnih reči i namera pretrage' },
      { ix: '01.8', label: 'Deklarisana polazna osnova, sa uporedivim periodima' },
    ],
  },
  deliver: {
    label: 'šta dobijate',
    h2: 'Redosled, a ne zaostatak.',
    paras: [
      'Isporuka je spisak izmena u redosledu u kom treba da se primene. Za svaku piše šta se menja, zašto ide pre sledeće, kako se posle proverava i da li se može posebno vratiti.',
      'Ako postoji repozitorijum, rad stiže kao jedan pull request po ispravci. Ako ne postoji (hostovana platforma, agencija koja poseduje build, CMS bez kontrole verzija), stiže kao precizno napisan skup izmena. Nigde u tom dokumentu ne piše „optimizovati“ ili „poboljšati“.',
      'Audit ostavlja polaznu osnovu u Search Console-u, sa periodima jednake dužine, tako da se pre i posle mogu izmeriti.',
    ],
  },
  proof: {
    label: 'dokazi',
    h2: 'Gde je ovo urađeno.',
    intro: 'Dva angažmana koja su počela od dijagnoze.',
    caseIds: ['case-legal', 'case-saas'],
  },
  faq: {
    label: 'pitanja',
    h2: 'Pitanja koja se prva postavljaju.',
    items: [
      {
        q: 'Koliko košta audit?',
        a: 'Dijagnostika je besplatna. Ako radimo zajedno, kompletan audit se gradi na toj osnovi i uglavnom ga ne naplaćujem posebno.',
      },
      {
        q: 'Koliko traje audit?',
        a: 'Dijagnoza se pročita za nedelju dana. Duže traje primena izmena, a to zavisi od toga ko ih sprovodi i koliko ih je.',
      },
      {
        q: 'Isporučujete izveštaj ili izmene?',
        a: 'Isporučujem izmene. Ako imam pristup repozitorijumu, kao pull request-ove, po jedan za svaku ispravku. Ako nemam, kao dokumentovan skup izmena, sa razlogom i načinom provere za svaku.',
      },
      {
        q: 'Šta ako sajt nema tehničkih problema?',
        a: 'Reći ću vam to. Ako se sajt čisto indeksira i jednostavno nema ništa vredno rangiranja, tehnički rad neće doneti saobraćaj, i bolje je to reći nego prodavati.',
      },
      {
        q: 'Da li vam treba pristup našem kodu?',
        a: 'Ne. Sa pristupom je brže i jeftinije. Bez pristupa iste ispravke stižu kao dokumentovan skup izmena koji primenjuje vaš programer ili vaša platforma.',
      },
    ],
  },
  related: {
    h2: 'Povezano',
    items: [
      { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Kada dijagnoza ukazuje na crawl, indeksiranje ili renderovanje.' },
      { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Kada isti rad mora da važi na više tržišta.' },
      { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Kada imate ljude za primenu, a treba vam smer.' },
    ],
  },
};

const lokalniSeo: ServicePage = {
  locale: 'sr',
  meta: {
    title: 'Lokalni SEO u Čileu: Google Business Profile i stranice po gradovima | Indexa',
    description:
      'Lokalni SEO u Čileu: Google Business Profile, recenzije, usklađenost podataka i stranice po usluzi i gradu sa stvarnom potražnjom.',
  },
  kicker: '03 · Lokalni SEO',
  name: 'Lokalni SEO',
  h1: 'Lokalni SEO u Čileu: biti vidljiv kada ljudi traže u blizini.',
  sub: 'Google Business Profile, recenzije, usklađeni podaci i stranice po usluzi i gradu. Osnova je ista kao u ostatku SEO-a: sajt može da se crawl-uje i svaka stranica odgovara na jednu nameru.',
  ctaPrimary: 'Besplatna dijagnostika',
  ctaSecondary: 'Šta uključuje',
  ctaPrimaryTo: 'diagnosis',
  panel: {
    file: 'schema/local-business.json',
    fileNote: '· ilustrativan primer',
    chip: 'primer',
    foot: 'Lokalna oznaka pomaže samo ako se slaže sa onim što piše na stranici i u Business Profile-u. Naziv, adresa i telefon moraju biti identični svuda.',
    lines: [
      { n: '01', g: ' ', t: '"@type": "LocalBusiness",' },
      { n: '02', g: '−', t: '"areaServed": "Chile",', k: 'del' },
      { n: '02', g: '+', t: '"areaServed": ["Santiago", "Valparaíso", "Concepción"],', k: 'add' },
      { n: '03', g: '+', t: '"sameAs": ["Google profile", "LinkedIn"],', k: 'add' },
      { n: '04', g: ' ', t: '"telephone": "+56 …"' },
    ],
  },
  what: {
    label: 'šta je to',
    h2: 'Dve polovine: ono što je van sajta i ono što je na njemu.',
    paras: [
      'Lokalni SEO je rad na pojavljivanju u pretragama sa geografskom namerom: „advokat u Providencii“, „mehaničar u Concepciónu“, rezultati na mapi i stranice na vašem sajtu koje odgovaraju za grad ili oblast.',
      'Jedna polovina je van sajta: Google Business Profile, recenzije i naziv, adresa i telefon identični u svakom direktorijumu. Druga je na sajtu: jedna stranica po usluzi i po gradu gde postoji stvarna potražnja, sa sopstvenim sadržajem, a ne šablon u kome je zamenjen naziv grada.',
      'Ta poslednja rečenica je važna. Dupliranje stranice za svaki kraj daje skoro-duplikate i uzaludan crawl, a ne rangiranje. Ako grad nema potražnju, nema ni stranicu.',
    ],
  },
  does: {
    label: 'obim',
    h2: 'Šta posao zaista obuhvata.',
    intro: 'Sve ovo je uključeno u svaki angažman. Lokalni SEO se ne prodaje odvojeno od sajta koji može da se crawl-uje.',
    tiles: [
      { ix: '03.1', label: 'Google Business Profile: kategorije, usluge, fotografije i objave' },
      { ix: '03.2', label: 'Usklađenost naziva, adrese i telefona kroz direktorijume' },
      { ix: '03.3', label: 'Strategija recenzija i odgovori na njih' },
      { ix: '03.4', label: 'Stranice po usluzi i po gradu, svaka sa sopstvenom namerom' },
      { ix: '03.5', label: 'Strukturirani podaci za lokalno poslovanje' },
      { ix: '03.6', label: 'Pretrage po brendu i nazivu firme' },
      { ix: '03.7', label: 'Merenje: pozivi, uputstva za put i upiti iz profila' },
      { ix: '03.8', label: 'Pregled lokalnih konkurenata na mapi' },
    ],
  },
  deliver: {
    label: 'šta dobijate',
    h2: 'Stranice sa razlogom postojanja i profil koji im odgovara.',
    paras: [
      'Dobijate spisak gradova i usluga gde postoji potražnja, koja stranica treba da odgovori na svaki od njih i šta se odbacuje. Stranice se pišu za nameru, a ne za kombinaciju.',
      'Profil se usklađuje sa onim što sajt kaže, a izmene su precizno napisane i poređane redosledom kojim se najbolje primenjuju. Postoji izmereno pre i posle, sa periodima jednake dužine.',
    ],
  },
  proof: {
    label: 'dokazi',
    h2: 'Gde je ovo urađeno.',
    intro: 'Angažman u Čileu, u regulisanoj kategoriji.',
    caseIds: ['case-legal'],
  },
  faq: {
    label: 'pitanja',
    h2: 'Pitanja koja se prva postavljaju.',
    items: [
      {
        q: 'Da li lokalni SEO radi ako prodajem u celom Čileu?',
        a: 'Zavisi od toga gde je potražnja. Ako pretraga ima geografsku nameru, da. Ako kupac traži proizvod bez grada, rad je na stranicama proizvoda ili usluga, a ne na mapi.',
      },
      {
        q: 'Koliko stranica po gradovima ima smisla?',
        a: 'Onoliko koliko ima stvarne potražnje i nečega drugačijeg da se kaže. Jedna stranica po kraju sa istim tekstom ne donosi ništa: stvara duplikate. Više volim malo i dobro.',
      },
      {
        q: 'Da li su recenzije važne?',
        a: 'Važne su za mapu i za svakoga ko bira između dve opcije. Ne kupujem ih niti ih izmišljam, i ne preporučujem to. Može se tražiti na pravi način i odgovarati na njih.',
      },
      {
        q: 'Može li lokalni SEO da zameni Google Ads?',
        a: 'U jednom objavljenom slučaju advokatska kancelarija je smanjila trošak za Google Ads za 90% uz održan broj upita, prema rečima samog klijenta. Ne obećavam to za vaš slučaj: zavisi od konkurencije i od polazne tačke.',
      },
    ],
  },
  related: {
    h2: 'Povezano',
    items: [
      { id: 'audit-seo', title: 'SEO audit', blurb: 'Prethodna dijagnostika koja određuje šta se prvo popravlja.' },
      { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Temelji na kojima moraju da stoje lokalne stranice.' },
      { id: 'industry-legal', title: 'Advokatske kancelarije', blurb: 'Regulisana kategorija u kojoj konkurenti kupuju iste klikove.' },
    ],
  },
};

const aiVidljivost: ServicePage = {
  locale: 'sr',
  meta: {
    title: 'AI vidljivost: pojavljivanje u Google i asistent odgovorima | Indexa',
    description:
      'AI vidljivost: strukturirani podaci, entiteti i stranice čitljive bez JavaScript-a, uz merenje koje kaže šta može a šta ne može da se izmeri.',
  },
  kicker: '05 · AI vidljivost',
  name: 'AI vidljivost',
  h1: 'AI vidljivost: šta Google i asistenti pročitaju pre nego što vas citiraju.',
  sub: 'Strukturirani podaci, entiteti i stranice koje se čitaju bez pokretanja JavaScript-a. I merenje koje jasno kaže šta može a šta ne može da se izmeri.',
  ctaPrimary: 'Besplatna dijagnostika',
  ctaSecondary: 'Šta uključuje',
  ctaPrimaryTo: 'diagnosis',
  panel: {
    file: 'app/layout.tsx',
    fileNote: '· graf entiteta',
    chip: 'primer',
    foot: 'Asistent citira ono što može da poveže sa entitetom. Oznaka povezuje organizaciju, osobu, uslugu i pitanja istim identifikatorima.',
    lines: [
      { n: '01', g: ' ', t: '"@graph": [' },
      { n: '02', g: '+', t: '{ "@type": "Organization", "@id": "…/#org" },', k: 'add' },
      { n: '03', g: '+', t: '{ "@type": "Person", "worksFor": { "@id": "…/#org" } },', k: 'add' },
      { n: '04', g: '+', t: '{ "@type": "Service", "provider": { "@id": "…/#org" } },', k: 'add' },
      { n: '05', g: '+', t: '{ "@type": "FAQPage", "mainEntity": [ … ] }', k: 'add' },
      { n: '06', g: ' ', t: ']' },
    ],
  },
  what: {
    label: 'šta je to',
    h2: 'Šta se danas može izmeriti, a šta ne.',
    paras: [
      'AI asistenti i Google-ove AI funkcije čitaju isti sajt kao pretraživač, sa manje strpljenja. Ako stranici treba JavaScript da bi prikazala sadržaj, ili ako organizacija i usluga nisu deklarisane kao entiteti, odgovor koji se sastavlja ne uključuje vas.',
      'Može se meriti pojavljivanje u Google-ovim generativnim AI funkcijama, koje Search Console prijavljuje u beta fazi. Ne može se tim izvorom meriti ChatGPT, Perplexity ni drugi asistenti, i to navodim umesto da procenjujem.',
      'Isti tehnički i višejezični rad iz SaaS slučaja izvor je tih podataka: 84.951 prikaz unutar Google-ovih AI odgovora između 18. maja i 4. decembra 2026.',
    ],
  },
  does: {
    label: 'obim',
    h2: 'Šta posao zaista obuhvata.',
    intro: 'Sve ovo se oslanja na tehnički rad. Ako se sajt ne indeksira dobro, ne pojavljuje se ni u AI odgovorima.',
    tiles: [
      { ix: '05.1', label: 'Polazna osnova pojavljivanja u Google-ovim AI funkcijama' },
      { ix: '05.2', label: 'Strukturirani podaci i graf entiteta' },
      { ix: '05.3', label: 'Čitanje stranica bez pokretanja JavaScript-a' },
      { ix: '05.4', label: 'Pristup crawlera: robots.txt i blokade' },
      { ix: '05.5', label: 'Stranice koje odgovaraju na konkretna pitanja, odgovor prvi' },
      { ix: '05.6', label: 'Usklađenost entiteta između sajta i spoljnih profila' },
      { ix: '05.7', label: 'Merenje po tržištu i po jeziku' },
      { ix: '05.8', label: 'Ono što se ne može izmeriti, deklarisano' },
    ],
  },
  deliver: {
    label: 'šta dobijate',
    h2: 'Polazna osnova, graf koji se validira i pošteno čitanje.',
    paras: [
      'Dobijate trenutno stanje: koje se stranice čitaju bez JavaScript-a, koji su entiteti deklarisani, šta blokira crawlere i šta se već pojavljuje u Google-ovim AI funkcijama.',
      'Izmene stižu kao i svaki drugi tehnički rad: jedan pull request po ispravci, ili dokumentovan skup izmena, sa načinom provere.',
      'Merenje koristi periode jednake dužine i navodi koji izvor prijavljuje svaku brojku.',
    ],
  },
  proof: {
    label: 'dokazi',
    h2: 'Gde je ovo urađeno.',
    intro: 'Isti rad iz SaaS slučaja je izvor ovog panela.',
    caseIds: [],
    aiPanel: true,
  },
  faq: {
    label: 'pitanja',
    h2: 'Pitanja koja se prva postavljaju.',
    items: [
      {
        q: 'Mogu li da izmerim da li me ChatGPT citira?',
        a: 'Ne preko Search Console-a, koji prijavljuje samo Google-ove AI Overviews i AI Mode. Postoje drugi alati koji uzorkuju upite; tretiram ih kao uzorak i to kažem, a ne kao potpuno merenje.',
      },
      {
        q: 'Treba li mi llms.txt fajl?',
        a: 'To je opcioni fajl i nema čvrstih dokaza da menja to da li ćete biti citirani. Prvo se proverava ono što može: stranica se čita bez JavaScript-a, robots.txt ne blokira crawlere koje želite, a entiteti su deklarisani.',
      },
      {
        q: 'Da li ovo zamenjuje klasični SEO?',
        a: 'Ne. AI funkcije čitaju isti sajt. Ako se sajt ne indeksira dobro, ne pojavljuje se ni tamo, zbog čega tehnički rad ide prvi.',
      },
    ],
  },
  related: {
    h2: 'Povezano',
    items: [
      { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Temelji koji uslovljavaju sve ostalo.' },
      { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Tržišta na kojima se pojavljuju AI odgovori.' },
      { id: 'audit-seo', title: 'SEO audit', blurb: 'Dijagnoza koja određuje šta se prvo popravlja.' },
    ],
  },
};

const seoAgencijaSantiago: ServicePage = {
  locale: 'sr',
  meta: {
    title: 'SEO agencija u Santiagu: tehnička, a ne izveštajna | Indexa',
    description:
      'SEO agencija u Santiagu za čileanske kompanije koje prodaju u zemlji i van nje. Tehnički rad sproveden u kodu, sa proverljivim slučajevima.',
    ogTitle: 'SEO agencija u Santiagu — tehnička, a ne izveštajna',
    ogDescription:
      'Tehnički SEO sproveden za čileanske kompanije, sa podacima iz Search Console-a i deklarisanim periodima poređenja.',
  },
  kicker: '05 · Santiago',
  name: 'SEO agencija u Santiagu',
  h1: 'SEO agencija u Santiagu, sa uključenim tehničkim radom.',
  sub: 'Za čileanske kompanije koje prodaju ovde, u inostranstvu ili i jedno i drugo — sa primenjenom ispravkom, a ne samo opisanom.',
  lede: 'Čileansko SEO tržište uglavnom prodaje izveštaje i mesečne preglede. To je jeftinije proizvesti nego sprovesti, i objašnjava zašto mnoge kompanije godinama plaćaju SEO a da se na njihovom sajtu ništa strukturalno ne menja.',
  ledeEmphasis: 'Ovde je isporuka izmena, a ne dokument koji je opisuje.',
  ctaPrimary: 'Pregledajte svoj sajt',
  ctaSecondary: 'Pogledajte slučajeve',
  ctaSecondaryTo: '#results',
  panel: {
    file: 'app/[region]/[comuna]/page.tsx',
    fileNote: '· 346 stranica po opštinama, 41 sa sopstvenim sadržajem',
    chip: 'dijagnostikovano',
    foot: 'Generisanje jedne stranice po opštini je najčešći šablon u čileanskom lokalnom SEO-u, i onaj koji se najčešće završi tako što se 88% sajta takmiči samo sa sobom bez ikakve koristi.',
    lines: [
      { n: '04', g: ' ', t: 'const comunas = await db.comunas.findMany();' },
      { n: '05', g: '−', t: '  return comunas.map((c) => ({ comuna: c.slug }));', k: 'del' },
      { n: '06', g: '+', t: "  // 305 of 346 districts don't have a single registered", k: 'add' },
      { n: '07', g: '+', t: "  // professional: the page exists, the content doesn't.", k: 'add' },
      { n: '08', g: '+', t: '  return comunas.filter((c) => c._count.profesionales > 0)', k: 'add' },
      { n: '09', g: '+', t: '    .map((c) => ({ comuna: c.slug }));', k: 'add' },
      { n: '10', g: ' ', t: '}' },
    ],
  },
  what: {
    label: 'šta je to',
    h2: 'Isti rad, sa lokalnim tržištem na umu.',
    paras: [
      'Veliki deo čileanskih kompanija koje traže SEO ima isti problem: sajt koji je napravila dizajnerska agencija, migraciju koju niko nije proverio sa stanovišta pretrage i stranice koje Google indeksira napola. Ništa od toga se ne rešava objavljivanjem više članaka.',
      'Rad je isti kao što je opisano na ostatku ovog sajta — indeksiranje, canonical oznake, arhitektura, Core Web Vitals, migracije — sa dve praktične razlike: vremenska zona se poklapa, a razgovor o budžetima i rokovima vodi se u kontekstu lokalnog tržišta umesto da se preračunava iz evra.',
      'Za kompanije koje izvoze, a u Čileu ih je mnogo, problem pretrage obično nije na španskom. Tada se rad prebacuje na međunarodni SEO, i vredi to znati pre nego što se šest meseci uloži u optimizaciju pogrešnog tržišta.',
    ],
  },
  does: {
    label: 'obim',
    h2: 'Šta posao zaista obuhvata.',
    intro: 'Isto kao na svakom drugom tržištu, plus ono što je lokalnom tržištu najčešće potrebno.',
    tiles: [
      { ix: '05.1', label: 'Dijagnoza indeksiranja i pokrivenosti' },
      { ix: '05.2', label: 'Spasavanje loše izvedenih migracija' },
      { ix: '05.3', label: 'Lokalni SEO i Google Business Profile' },
      { ix: '05.4', label: 'Kanibalizacija između stranica opština i regiona' },
      { ix: '05.5', label: 'Arhitektura i interno linkovanje' },
      { ix: '05.6', label: 'Core Web Vitals na lokalnom hostingu' },
      { ix: '05.7', label: 'Strukturirani podaci za lokalno poslovanje' },
      { ix: '05.8', label: 'Izlazak na izvozna tržišta kada je primenljivo' },
    ],
  },
  deliver: {
    label: 'šta dobijate',
    h2: 'Primenjena izmena i način da se proveri.',
    paras: [
      'Ako postoji repozitorijum, rad stiže kao pull request po ispravci. Ako je sajt na WordPress-u, a održavanje vodi agencija, stiže kao skup izmena napisan dovoljno precizno da ga ta agencija primeni bez tumačenja.',
      'U oba slučaja postoji merenje pre i posle u Search Console-u, sa periodima jednake dužine. Ako vam neko pokaže procenat a ne kaže sa kojim je periodom upoređen, to je prvo pitanje koje vredi postaviti.',
    ],
  },
  proof: {
    label: 'dokazi',
    h2: 'Gde je ovo urađeno.',
    intro: 'Čileanska advokatska kancelarija i izvoznik koji prodaje na šest tržišta.',
    caseIds: ['case-legal', 'case-food'],
  },
  faq: {
    label: 'pitanja',
    h2: 'Pitanja koja se prva postavljaju.',
    items: [
      {
        q: 'Radite li samo sa kompanijama iz Santiaga?',
        a: 'Ne. Većina posla je na daljinu, a sajt ne zna gde vam je kancelarija. Ova stranica postoji jer je „SEO agencija Santiago“ izraz koji ljudi traže, a ne zato što lokacija menja rad. Ima klijenata u regionima i van Čilea.',
      },
      {
        q: 'Koliko košta i koliko traje?',
        a: 'Tri načina rada: jedna konkretna stvar koja se reši i isporuči, sa fiksnim obimom i rokom; vođenje celokupnog SEO-a, mesečno, sa minimumom od dvanaest meseci; i vođenje vašeg tima, mesečno. Cena se određuje nakon procene obima, jer zavisi od stanja sajta i broja tržišta. Većina počinje sa prvim, jer ima kraj i može se videti šta je dao.',
      },
      {
        q: 'Već imamo agenciju. Da li i dalje ima smisla?',
        a: 'Da, i to je obično angažman konsaltinga. Drugo mišljenje o onome što vaša agencija predlaže, ili nezavisan audit pre migracije, košta mnogo manje nego otkriti problem šest meseci kasnije. Ne morate menjati dobavljača da bi neko pregledao rad.',
      },
    ],
  },
  related: {
    h2: 'Povezano',
    items: [
      { id: 'technical-seo', title: 'Tehnički SEO', blurb: 'Detalji o tome šta tehnički rad obuhvata i kojim se redom radi.' },
      { id: 'international-seo', title: 'Međunarodni SEO', blurb: 'Kada kompanija izvozi, a problem pretrage nije na španskom.' },
      { id: 'seo-consulting', title: 'SEO konsultant', blurb: 'Kada već postoji tim ili agencija, a nedostaje smer.' },
    ],
  },
};

export const srMoreServices = {
  'audit-seo': seoAudit,
  'local-seo': lokalniSeo,
  'ai-visibility': aiVidljivost,
  'agencia-seo-santiago': seoAgencijaSantiago,
} as const;
