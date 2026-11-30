import type {
  BudgetTier,
  BuildPhoto,
  FaqItem,
  Lang,
  ServiceCategory,
  ServiceCode,
  WorkflowStep,
} from '../types';

export const CONTACT_CONFIG = {
  web3formsKey: '1d3000d4-ee00-4c9b-b761-80251f3d5c0d',
  endpointUrl: '',
};

export const ALLOWED_SERVICES: readonly ServiceCode[] = [
  'cleaning',
  'repaste',
  'upgrade',
  'windows',
  'maintenance',
  'build',
  'console',
  'diagnostics',
];

export const BUILD_GALLERY: BuildPhoto[] = [
  {
    id: 'red',
    src: '/assets/aistudio/build-1_03269802.jpg',
    posClass: 'object-[center_54%]',
    slideLabelKey: 'home.slide1',
    tabLabelKey: 'work.vRed',
    altKey: 'work.alt1',
  },
  {
    id: 'interior',
    src: '/assets/aistudio/build-3_cfb17a5c.jpg',
    posClass: 'object-[center_52%]',
    slideLabelKey: 'home.slide2',
    tabLabelKey: 'work.vClean',
    altKey: 'work.alt2',
  },
  {
    id: 'parts',
    src: '/assets/aistudio/build-2_48a694d2.jpg',
    posClass: 'object-[center_56%]',
    slideLabelKey: 'home.slide3',
    tabLabelKey: 'work.vParts',
    altKey: 'work.alt3',
  },
  {
    id: 'angled',
    src: '/assets/aistudio/keszgep_b519d79c.jpg',
    posClass: 'object-[center_50%]',
    slideLabelKey: 'home.slide4',
    tabLabelKey: 'work.vAngled',
    altKey: 'work.alt4',
  },
];

export const BEFORE_AFTER_PHOTOS = {
  before: '/assets/aistudio/koszosgep_db87bfc5.jpg',
  after: '/assets/aistudio/tisztagep_1044023c.jpg',
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    index: '01',
    titleKey: 'workflow.w1T',
    descKey: 'workflow.w1D',
    timeKey: 'workflow.w1Time',
  },
  {
    index: '02',
    titleKey: 'workflow.w2T',
    descKey: 'workflow.w2D',
    timeKey: 'workflow.w2Time',
  },
  {
    index: '03',
    titleKey: 'workflow.w3T',
    descKey: 'workflow.w3D',
    timeKey: 'workflow.w3Time',
  },
  {
    index: '04',
    titleKey: 'workflow.w4T',
    descKey: 'workflow.w4D',
    timeKey: 'workflow.w4Time',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'maintenance',
    index: '01',
    titleKey: 'services.cat1T',
    rows: [
      {
        id: 'pc-clean',
        code: 'cleaning',
        titleKey: 'services.s1T',
        descKey: 'services.s1D',
        priceKey: 'services.s1P',
      },
      {
        id: 'cpu-repaste',
        code: 'repaste',
        titleKey: 'services.s2T',
        descKey: 'services.s2D',
        priceKey: 'services.s2P',
      },
    ],
  },
  {
    id: 'hardware',
    index: '02',
    titleKey: 'services.cat2T',
    subtitleKey: 'services.cat2Sub',
    rows: [
      {
        id: 'upg-1',
        code: 'upgrade',
        titleKey: 'services.u1T',
        descKey: 'services.u1D',
        priceKey: 'services.u1P',
      },
      {
        id: 'upg-2',
        code: 'upgrade',
        titleKey: 'services.u2T',
        descKey: 'services.u2D',
        priceKey: 'services.u2P',
      },
      {
        id: 'upg-3',
        code: 'upgrade',
        titleKey: 'services.u3T',
        descKey: 'services.u3D',
        priceKey: 'services.u3P',
      },
    ],
    footerNoteKey: 'services.cat2Note',
  },
  {
    id: 'software',
    index: '03',
    titleKey: 'services.cat3T',
    rows: [
      {
        id: 'win-reinstall',
        code: 'windows',
        titleKey: 'services.w1T',
        descKey: 'services.w1D',
        priceKey: 'services.w1P',
        noteKey: 'services.w1Note',
      },
      {
        id: 'sys-maint',
        code: 'maintenance',
        titleKey: 'services.m1T',
        descKey: 'services.m1D',
        priceKey: 'services.m1P',
      },
    ],
  },
  {
    id: 'builds-consoles',
    index: '04',
    titleKey: 'services.cat4T',
    rows: [
      {
        id: 'custom-build',
        code: 'build',
        titleKey: 'services.b1T',
        descKey: 'services.b1D',
        priceKey: 'services.b1P',
      },
      {
        id: 'console-service',
        code: 'console',
        titleKey: 'services.c1T',
        descKey: 'services.c1D',
        priceKey: 'services.c1P',
      },
      {
        id: 'diagnostics',
        code: 'diagnostics',
        titleKey: 'services.d1T',
        descKey: 'services.d1D',
        priceKey: 'services.d1P',
        noteKey: 'services.d1Note',
      },
    ],
  },
];

export const BUDGET_TIERS: BudgetTier[] = [
  {
    id: '250-400',
    labelKey: 'budget.t1Label',
    descKey: 'budget.t1Desc',
    prefillKey: 'budget.t1Prefill',
  },
  {
    id: '400-650',
    labelKey: 'budget.t2Label',
    descKey: 'budget.t2Desc',
    prefillKey: 'budget.t2Prefill',
  },
  {
    id: '650+',
    labelKey: 'budget.t3Label',
    descKey: 'budget.t3Desc',
    prefillKey: 'budget.t3Prefill',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  { id: 'parts', questionKey: 'faq.q1', answerKey: 'faq.a1' },
  { id: 'paste', questionKey: 'faq.q2', answerKey: 'faq.a2' },
  { id: 'pickup', questionKey: 'faq.q3', answerKey: 'faq.a3' },
  { id: 'windows', questionKey: 'faq.q4', answerKey: 'faq.a4' },
  { id: 'limits', questionKey: 'faq.q5', answerKey: 'faq.a5' },
  { id: 'payment', questionKey: 'faq.q6', answerKey: 'faq.a6' },
];

export const COPY: Record<Lang, Record<string, string>> = {
  hu: {
    'meta.title': 'RedlinePC - Gyors. Tiszta. Stabil.',
    'a11y.skip': 'Ugrás a tartalomra',
    'a11y.primaryNav': 'Fő navigáció',
    'a11y.mobileNav': 'Mobil navigáció',
    'a11y.langSwitch': 'Nyelvváltó',
    'a11y.themeToggle': 'Világos és sötét mód váltása',
    'a11y.menuOpen': 'Menü megnyitása',
    'a11y.menuClose': 'Menü bezárása',

    'nav.home': 'Áttekintés',
    'nav.services': 'Szolgáltatások',
    'nav.work': 'Munkáink',
    'nav.contact': 'Kapcsolat',

    'home.title': 'Gyors. Tiszta. Stabil.',
    'home.sub':
      'Asztali PC tisztítás, Arctic MX-6 pasztázás, hardverbővítés, szoftveres karbantartás és egyedi gépépítés Hódmezővásárhelyen — kiszállással bárhova.',
    'home.cta1': 'Időpontot kérek',
    'home.cta2': 'Árak és szolgáltatások',
    'home.tag': 'Gyors. Tiszta. Stabil.',
    'home.carouselAria': 'Munkáink bemutató',
    'home.dotsAria': 'Bemutató diák',
    'home.slide1': 'Noctua NH-D15 · RX 9070 XT ›',
    'home.slide2': 'Tiszta szellőzés · Kábelezés ›',
    'home.slide3': 'Minőségi alkatrészek ›',
    'home.slide4': 'Stúdió fény · Kész összeállítás ›',

    'home.f1Title': 'Hódmezővásárhely + környéke',
    'home.f1Desc':
      'Személyes átadás-átvétel Hódmezővásárhelyen, vagy kiszállás autóval Szeged, Makó, Szentes, Orosháza és környékére előzetes egyeztetéssel.',
    'home.f2Title': 'Gyors átfutási idő',
    'home.f2Desc':
      'Tisztítás, pasztázás és hardverbővítés jellemzően 24 órán belül, egyedi gépépítés 2–4 nap alatt kész.',
    'home.f3Title': 'Rugalmas alkatrészbeszerzés',
    'home.f3Desc':
      'Hozhatod a saját alkatrészeidet, vagy igény esetén a megbízható beszerzőnktől rendeljük meg közösen.',

    'workflow.heading': 'Hogyan működik?',
    'workflow.sub': 'Átlátható folyamat az első üzenettől az átvételig.',
    'workflow.w1T': 'Üzenet és egyeztetés',
    'workflow.w1D': 'Megírod a gép adatait vagy a kért szolgáltatást, és előre egyeztetjük az árat.',
    'workflow.w1Time': 'Gyors válasz',
    'workflow.w2T': 'Átadás vagy kiszállás',
    'workflow.w2D':
      'Hódmezővásárhelyen személyesen, vagy kiszállással (Szeged, Makó, Szentes, Orosháza és környéke).',
    'workflow.w2Time': 'Időpontra',
    'workflow.w3T': 'Szerviz és tesztelés',
    'workflow.w3D': 'Portalanítás, pasztázás, szerelés és terheléses ellenőrzés egy gépre fókuszálva.',
    'workflow.w3Time': '24 óra / 2–4 nap',
    'workflow.w4T': 'Átvétel és fizetés',
    'workflow.w4D': 'Átvételkor átnézzük a végeredményt; fizethetsz készpénzben vagy átutalással.',
    'workflow.w4Time': 'Készpénz / Utalás',

    'services.title': 'Szolgáltatások és árak',
    'services.sub': 'Tiszta, előre látható díjak — munka előtt minden részletet egyeztetünk.',
    'services.pick': 'Kiválasztás',

    'services.cat1T': 'Karbantartás',
    'services.s1T': 'PC belső tisztítás / portalanítás',
    'services.s1D': 'Ház, porszűrők, ventilátorok, hűtőbordák és tápegység teljes portalanítása.',
    'services.s1P': '3 000 Ft',
    'services.s2T': 'CPU újrapasztázás',
    'services.s2D': 'Régi paszta alapos eltávolítása és friss Arctic MX-6 paszta felvitele.',
    'services.s2P': '4 000 Ft',

    'services.cat2T': 'Hardveres fejlesztés / csere',
    'services.cat2Sub': 'RAM, SSD, videokártya, tápegység és egyéb komponensek beépítése rendezett kábelezéssel.',
    'services.u1T': '1 alkatrész beszerelése',
    'services.u1D': 'Egy kiválasztott komponens cseréje vagy bővítése és működési teszt.',
    'services.u1P': '3 000 Ft',
    'services.u2T': '2 alkatrész beszerelése',
    'services.u2D': 'Két alkatrész egyidejű beszerelése, kábelezés igazítása és ellenőrzése.',
    'services.u2P': '4 000 Ft',
    'services.u3T': '3 vagy több alkatrész beszerelése',
    'services.u3D': 'Nagyobb bővítési csomag felső díjkorláttal.',
    'services.u3P': 'max. 5 000 Ft',
    'services.cat2Note': 'Hardveres munkák mellé kedvezményes belső tisztítás kérhető.',

    'services.cat3T': 'Szoftver',
    'services.w1T': 'Windows 10 / 11 újratelepítés',
    'services.w1D': 'Tiszta rendszertelepítés eredeti Microsoft telepítővel és friss driverekkel.',
    'services.w1P': '4 000 Ft',
    'services.w1Note':
      'Az aktiválás nem része a szolgáltatásnak; a rendszer aktiválás nélkül is használható, meglévő jogtiszta licenc esetén pedig segítünk az aktiválásban.',
    'services.m1T': 'Alap rendszerkarbantartás / víruseltávolítás',
    'services.m1D': 'Felesleges programok és kártevők eltávolítása, alap rendszeroptimalizálás.',
    'services.m1P': '2 000 Ft',

    'services.cat4T': 'Gépépítés, konzolok és bevizsgálás',
    'services.b1T': 'Egyedi PC-építés',
    'services.b1D':
      'Teljes PC építés előre egyeztetett alkatrészekből, kábelezéssel, alapbeállításokkal, stabilitási teszttel, igény esetén Windows telepítéssel.',
    'services.b1P': 'Egyeztetés alapján',
    'services.c1T': 'Konzolok tisztítása és állapotfelmérése',
    'services.c1D':
      'Előzetes egyeztetéssel: belső és külső tisztítás, valamint alap hibakeresés (komolyabb javítást nem vállalunk).',
    'services.c1P': 'Egyeztetés alapján',
    'services.d1T': 'Hibaellenőrzés / bevizsgálás',
    'services.d1D': 'Hardveres vagy rendszerhiba feltárása és okának pontos meghatározása.',
    'services.d1P': '2 000 Ft',
    'services.d1Note': 'Csak akkor kerül felszámításra, ha a hiba oka előzetesen nem ismert.',

    'services.okH': 'Személyes átvétel, kiszállás és fizetés',
    'services.okP':
      'Hódmezővásárhelyen személyesen, vagy autóval Szeged, Makó, Szentes, Orosháza és környékén előre egyeztetett feltételekkel. Fizetés készpénzben és átutalással.',
    'services.noH': 'Amit nem vállalunk',
    'services.noP':
      'Laptopok esetén kizárólag szoftveres munkát vállalunk (hardveres laptopjavítást nem), valamint nem vállalunk videokártya-megbontást és komolyabb konzol-javítást.',

    'calc.title': 'Kombinált árkalkulátor',
    'calc.sub': 'Válaszd ki, mire van szüksége a gépednek, és küldd át egy kattintással.',
    'calc.upgradeLabel': 'Hardveres fejlesztés / csere',
    'calc.upg0': 'Nem kérek',
    'calc.upg1': '1 alkatrész',
    'calc.upg2': '2 alkatrész',
    'calc.upg3': '3+ alkatrész',
    'calc.totalLabel': 'Becsült munkadíj',
    'calc.empty': 'Jelölj ki legalább egy szolgáltatást a kalkulációhoz.',
    'calc.discountNote':
      'Hardveres munka mellé a belső tisztítás kedvezményesen kérhető — a pontos kedvezményt egyeztetéskor mondjuk meg.',
    'calc.diagNote': 'A 2 000 Ft-os bevizsgálás csak ismeretlen hiba esetén kerül felszámításra.',
    'calc.cta': 'Kiválasztottak igénylése',
    'calc.reset': 'Törlés',
    'calc.prefillHeader': 'Kalkulátorral kiválasztott szolgáltatások:',
    'calc.prefillTotal': 'Becsült alap munkadíj:',

    'faq.heading': 'Gyakori kérdések',
    'faq.q1': 'Honnan lesznek az alkatrészek bővítéshez vagy gépépítéshez?',
    'faq.a1':
      'Teljesen opcionális: hozhatod a saját, általad megvett alkatrészeidet, vagy ha szeretnéd, a megbízható beszerzőnktől mi szerezzük be az egyeztetett keret alapján.',
    'faq.q2': 'Milyen hővezető pasztát használtok?',
    'faq.a2':
      'Főként Arctic MX-6 pasztát használunk, amely tartós, magas hővezető képességű és hosszú távon stabil hőmérsékletet biztosít.',
    'faq.q3': 'Csak Hódmezővásárhelyen belül dolgoztok?',
    'faq.a3':
      'A személyes átadás-átvétel Hódmezővásárhelyen van, de előzetes egyeztetéssel autóval bárhova el tudok menni a gépért (például Szeged, Makó, Szentes, Orosháza és környéke). Az esetleges kiszállási feltételeket mindig előre megbeszéljük.',
    'faq.q4': 'Hogyan működik a Windows újratelepítés és a laptopok szervize?',
    'faq.a4':
      'Eredeti Microsoft telepítőt használunk driverekkel (4 000 Ft). Az aktiválás nem része a szolgáltatásnak, de a Windows anélkül is használható, meglévő jogtiszta kulcsnál pedig segítünk. Laptopoknál csak szoftveres munkát vállalunk.',
    'faq.q5': 'Mennyi idő alatt készül el a gépem?',
    'faq.a5':
      'A tisztítás, újrapasztázás, szoftveres munka és bővítés általában 24 órán belül elkészül, az egyedi gépépítés pedig 2–4 napot vesz igénybe.',
    'faq.q6': 'Milyen fizetési módok vannak?',
    'faq.a6': 'Átvételkor készpénzben és banki átutalással is tudsz fizetni.',

    'work.title': 'Munkáink',
    'work.sub': 'Egyedi építés, választható ársávok és valódi belső takarítás előtte–utána.',
    'work.zoomAria': 'Egyedi PC-építés fotó nagyítása',
    'work.viewTabAria': 'Építési fotók',
    'work.vRed': 'Piros fény',
    'work.vClean': 'Belső',
    'work.vParts': 'Alkatrészek',
    'work.vAngled': 'Oldalnézet',
    'work.alt1':
      'Fekete egyedi PC piros stúdió világításban Noctua NH-D15 chromax.black hűtővel és ASUS TUF Radeon kártyával',
    'work.alt2':
      'Elkészült egyedi számítógép nyitott oldallappal, Radeon TUF videokártyával és Fractal ventilátorokkal',
    'work.alt3':
      'Prémium alkatrészek építés előtt: Seasonic Focus GX-1000, Noctua NH-D15 chromax.black, MSI X870E Tomahawk, RX 9070 XT',
    'work.alt4':
      'Oldalnézeti stúdió fotó az elkészült fekete gépről piros-kék világításban',
    'work.lbAria': 'Fotó előnézet',
    'work.lbClose': 'Bezárás',
    'work.bTitle': 'Letisztult fekete építés',
    'work.bDesc':
      'Játékra és munkára összerakva, halk kéttornyos hűtéssel és elrejtett kábelezéssel. Hozott vagy közösen beszerzett alkatrészekből, 2–4 napos átfutással.',
    'work.k1': 'Hűtés',
    'work.k2': 'Grafika',
    'work.k3': 'Alaplap',
    'work.k4': 'Tápegység',
    'work.bCta': 'Ajánlatkérés ezzel a kerettel',

    'budget.label': 'Tervezett keret kiválasztása',
    'budget.t1Label': '250–400e Ft',
    'budget.t1Desc': 'Belépő és középkategóriás 1080p játékra, tanulásra és mindennapi munkára.',
    'budget.t1Prefill': 'Egyedi PC-építést szeretnék kb. 250–400 ezer Ft közötti kerettel. Felhasználás: ',
    'budget.t2Label': '400–650e Ft',
    'budget.t2Desc': 'Erős 1440p gamer vagy tartalomgyártó összeállítás halk hűtéssel.',
    'budget.t2Prefill': 'Egyedi PC-építést szeretnék kb. 400–650 ezer Ft közötti kerettel. Felhasználás: ',
    'budget.t3Label': '650e+ Ft',
    'budget.t3Desc': 'Csúcskategóriás 4K gaming vagy komoly munkaállomás egyedi igényekre.',
    'budget.t3Prefill': 'Egyedi PC-építést szeretnék 650 ezer Ft feletti kerettel. Felhasználás: ',

    'work.baH': 'Takarítás: Előtte és utána',
    'work.baSub':
      'Húzd el a csúszkát, és nézd meg a különbséget a teljes portalanítás előtt és után.',
    'work.before': 'Előtte',
    'work.after': 'Utána',
    'work.sliderAria': 'Előtte és utána csúszka',
    'work.dirtyAlt': 'Poros és pókhálós Intel és GeForce GTX gép belseje takarítás előtt',
    'work.cleanAlt': 'Patyolattiszta Intel és GeForce GTX gép belseje takarítás után',
    'work.coolingTitle': 'Miért számít a portalanítás és az Arctic MX-6 paszta?',
    'work.coolingBody':
      'A porszűrőkön, ventilátorlapátokon és hűtőbordákon lerakódott por elzárja a légáramlást, ezért a ventilátorok magasabb fordulatszámon pörögnek, a processzor pedig terhelés alatt visszavehet a teljesítményéből. A teljes belső tisztítás és a friss Arctic MX-6 hővezető paszta helyreállítja a légáramlást, javítja a hőátadást és érezhetően halkabb, stabilabb működést eredményez.',

    'contact.title': 'Kapcsolat',
    'contact.sub':
      'Írd meg a géped adatait és hogy miben segíthetünk, vagy keress minket közvetlenül Instagramon.',
    'contact.directH': 'Elérhetőség, átadás és kiszállás',
    'contact.directP':
      'Személyes átadás-átvétel Hódmezővásárhelyen előzetes egyeztetéssel. Autóval történő kiszállás is megoldható (Szeged, Makó, Szentes, Orosháza és környéke — feltételek előre megbeszélve). Fizetés készpénzben és átutalással.',
    'contact.coverageLabel': 'Kiszállási körzet',
    'contact.coverageList': 'Hódmezővásárhely · Szeged · Makó · Szentes · Orosháza',
    'contact.paymentLabel': 'Fizetés',
    'contact.paymentValue': 'Készpénz · Banki átutalás',
    'contact.lt': 'Facebook és HardverApró (Linktree)',

    'form.name': 'Név',
    'form.namePh': 'Kovács Ádám',
    'form.email': 'E-mail',
    'form.emailPh': 'adam@pelda.hu',
    'form.service': 'Szolgáltatás',
    'form.opt0': 'Válassz szolgáltatást…',
    'form.opt.cleaning': 'PC belső tisztítás / portalanítás (3 000 Ft)',
    'form.opt.repaste': 'CPU újrapasztázás Arctic MX-6-tal (4 000 Ft)',
    'form.opt.upgrade': 'Hardveres fejlesztés / csere (3 000 – 5 000 Ft)',
    'form.opt.windows': 'Windows 10 / 11 újratelepítés (4 000 Ft)',
    'form.opt.maintenance': 'Alap rendszerkarbantartás / víruseltávolítás (2 000 Ft)',
    'form.opt.build': 'Egyedi PC-építés (egyeztetés alapján)',
    'form.opt.console': 'Konzol tisztítás / állapotfelmérés (egyeztetés alapján)',
    'form.opt.diagnostics': 'Hibaellenőrzés / bevizsgálás (2 000 Ft)',
    'form.msg': 'Részletek',
    'form.msgPh': 'Milyen gépről van szó, milyen hibát tapasztalsz, vagy mire építsünk?',
    'form.send': 'Küldés',
    'form.sending': 'Küldés…',
    'form.okTitle': 'Üzenet elküldve',
    'form.okDesc': 'Köszönjük a megkeresést! Hamarosan válaszolunk a részletekkel és az időponttal.',
    'form.again': 'Új üzenet írása',

    'err.name': 'Legalább 2 karaktert adj meg.',
    'err.email': 'Érvényes e-mail címet adj meg.',
    'err.service': 'Válassz szolgáltatást.',
    'err.msg': 'Legalább 10 és legfeljebb 1500 karaktert írj.',
    'err.cooldown': 'Kérjük, várj egy percet a következő üzenet előtt.',
    'err.bot': 'A spamvédelem blokkolta a küldést. Töltsd újra az oldalt.',
    'err.noEndpoint':
      'Az űrlap még nincs összekötve. Írj nekünk Instagramon (@redline_pc_hun).',
    'err.network': 'Hiba történt küldés közben. Próbáld újra vagy írj Instagramon.',

    'sum.name': 'Név',
    'sum.email': 'E-mail',
    'sum.service': 'Szolgáltatás',
    'sum.msg': 'Részletek',

    'footer.copy': '© 2026 RedlinePC · Hódmezővásárhely',
  },
  en: {
    'meta.title': 'RedlinePC - Fast. Clean. Stable.',
    'a11y.skip': 'Skip to content',
    'a11y.primaryNav': 'Primary navigation',
    'a11y.mobileNav': 'Mobile navigation',
    'a11y.langSwitch': 'Language switcher',
    'a11y.themeToggle': 'Toggle light or dark theme',
    'a11y.menuOpen': 'Open navigation menu',
    'a11y.menuClose': 'Close navigation menu',

    'nav.home': 'Overview',
    'nav.services': 'Services',
    'nav.work': 'Our Work',
    'nav.contact': 'Contact',

    'home.title': 'Fast. Clean. Stable.',
    'home.sub':
      'Desktop PC cleaning, Arctic MX-6 repasting, hardware upgrades, software maintenance, and custom builds in Hódmezővásárhely — with car pickup available anywhere.',
    'home.cta1': 'Book a service',
    'home.cta2': 'Services & pricing',
    'home.tag': 'Fast. Clean. Stable.',
    'home.carouselAria': 'Our Work showcase',
    'home.dotsAria': 'Showcase slides',
    'home.slide1': 'Noctua NH-D15 · RX 9070 XT ›',
    'home.slide2': 'Clean Airflow · Routed Cables ›',
    'home.slide3': 'Quality Parts · Built to Spec ›',
    'home.slide4': 'Dual-Tone Studio · Final Assembly ›',

    'home.f1Title': 'Hódmezővásárhely + nearby',
    'home.f1Desc':
      'In-person drop-off in Hódmezővásárhely, or car pickup across Szeged, Makó, Szentes, Orosháza, and surrounding towns by appointment.',
    'home.f2Title': 'Fast turnaround',
    'home.f2Desc':
      'Cleaning, repasting, and upgrades are typically finished within 24 hours; custom builds take 2–4 days.',
    'home.f3Title': 'Flexible part sourcing',
    'home.f3Desc':
      'Bring your own components or let us order them from our trusted supplier within your agreed budget.',

    'workflow.heading': 'How it works',
    'workflow.sub': 'Clear steps from your first message to pickup.',
    'workflow.w1T': 'Message & quote',
    'workflow.w1D': 'Share your PC details or needed service and we agree on the price upfront.',
    'workflow.w1Time': 'Quick reply',
    'workflow.w2T': 'Drop-off or pickup',
    'workflow.w2D':
      'Hand over in Hódmezővásárhely or arrange car collection around Szeged, Makó, Szentes, and Orosháza.',
    'workflow.w2Time': 'By schedule',
    'workflow.w3T': 'Service & testing',
    'workflow.w3D': 'Dust removal, repasting, clean assembly, and stability testing one machine at a time.',
    'workflow.w3Time': '24h / 2–4 days',
    'workflow.w4T': 'Pickup & payment',
    'workflow.w4D': 'Review the completed work on pickup; pay via cash or bank transfer.',
    'workflow.w4Time': 'Cash / Transfer',

    'services.title': 'Services & Pricing',
    'services.sub': 'Transparent HUF rates agreed before any work starts.',
    'services.pick': 'Request',

    'services.cat1T': 'Maintenance',
    'services.s1T': 'PC internal cleaning & dust removal',
    'services.s1D': 'Thorough dust removal from the case, filters, fan blades, heatsinks, and PSU.',
    'services.s1P': '3,000 Ft',
    'services.s2T': 'CPU repasting',
    'services.s2D': 'Old thermal compound cleaned off and replaced with fresh Arctic MX-6 paste.',
    'services.s2P': '4,000 Ft',

    'services.cat2T': 'Hardware Upgrades & Replacement',
    'services.cat2Sub': 'RAM, SSD, graphics card, power supply, and component installation with tidy cabling.',
    'services.u1T': '1 component installation',
    'services.u1D': 'Replacement or addition of a single component with functional verification.',
    'services.u1P': '3,000 Ft',
    'services.u2T': '2 components installation',
    'services.u2D': 'Installation of two components with clean cable routing and testing.',
    'services.u2P': '4,000 Ft',
    'services.u3T': '3 or more components installation',
    'services.u3D': 'Larger multi-part upgrade capped at a flat maximum labor fee.',
    'services.u3P': 'max. 5,000 Ft',
    'services.cat2Note': 'Discounted internal cleaning is available alongside hardware upgrade work.',

    'services.cat3T': 'Software',
    'services.w1T': 'Windows 10 / 11 reinstall',
    'services.w1D': 'Clean OS setup using an official Microsoft installer with up-to-date drivers.',
    'services.w1P': '4,000 Ft',
    'services.w1Note':
      'Activation is not included; Windows runs without activation, and we help activate if you already have a genuine license.',
    'services.m1T': 'Basic system upkeep & virus removal',
    'services.m1D': 'Removal of unwanted software and malware plus essential system cleanup.',
    'services.m1P': '2,000 Ft',

    'services.cat4T': 'Custom Builds, Consoles & Diagnostics',
    'services.b1T': 'Custom PC build',
    'services.b1D':
      'Full build from agreed parts, cable management, BIOS basics, stability testing, and optional Windows setup.',
    'services.b1P': 'By quote',
    'services.c1T': 'Console cleaning & basic inspection',
    'services.c1D':
      'By appointment: internal and external dust cleaning plus basic troubleshooting (no major repairs undertaken).',
    'services.c1P': 'By quote',
    'services.d1T': 'Fault check & diagnostics',
    'services.d1D': 'Pinpointing hardware or software faults when the underlying cause is unknown.',
    'services.d1P': '2,000 Ft',
    'services.d1Note': 'Only charged when the cause of the fault is not known in advance.',

    'services.okH': 'Drop-off, pickup & payment',
    'services.okP':
      'Drop-off in Hódmezővásárhely by appointment, or car pickup around Szeged, Makó, Szentes, and Orosháza with terms agreed upfront. Cash and bank transfer accepted.',
    'services.noH': 'Not undertaken',
    'services.noP':
      'Software-only service for laptops (no laptop hardware repairs), no graphics card disassembly, and no major console repairs.',

    'calc.title': 'Combined Price Calculator',
    'calc.sub': 'Select the services your PC needs and send the estimate in one click.',
    'calc.upgradeLabel': 'Hardware upgrade / replacement',
    'calc.upg0': 'None',
    'calc.upg1': '1 part',
    'calc.upg2': '2 parts',
    'calc.upg3': '3+ parts',
    'calc.totalLabel': 'Estimated labor',
    'calc.empty': 'Select at least one service to calculate an estimate.',
    'calc.discountNote':
      'Discounted internal cleaning is available alongside hardware upgrades — exact discount agreed upfront.',
    'calc.diagNote': 'The 2,000 Ft diagnostic fee applies only when the fault cause is unknown.',
    'calc.cta': 'Request selected services',
    'calc.reset': 'Clear',
    'calc.prefillHeader': 'Selected via service calculator:',
    'calc.prefillTotal': 'Estimated labor total:',

    'faq.heading': 'Frequently asked questions',
    'faq.q1': 'Do I need to supply my own parts for upgrades or custom builds?',
    'faq.a1':
      'Part sourcing is completely optional: you can bring your own components, or we can purchase everything from our supplier according to your budget.',
    'faq.q2': 'Which thermal paste do you use?',
    'faq.a2':
      'We primarily use Arctic MX-6 thermal compound for reliable heat transfer and long-term thermal stability.',
    'faq.q3': 'Is service only available inside Hódmezővásárhely?',
    'faq.a3':
      'Personal drop-off and pickup take place in Hódmezővásárhely, and I can also drive out by car to Szeged, Makó, Szentes, Orosháza, and surrounding areas by prior arrangement.',
    'faq.q4': 'How do Windows reinstalls and laptop services work?',
    'faq.a4':
      'Windows 10/11 reinstalls use an official Microsoft installer with drivers (4,000 Ft). Activation is not included, though Windows works unactivated and we assist with existing genuine keys. Laptops are software-only.',
    'faq.q5': 'How long does a service take?',
    'faq.a5':
      'Cleaning, repasting, software tasks, and component upgrades are usually completed within 24 hours; custom PC builds take 2–4 days.',
    'faq.q6': 'What payment methods do you accept?',
    'faq.a6': 'Both cash and bank transfer are accepted upon pickup.',

    'work.title': 'Our Work',
    'work.sub': 'Recent custom build, budget tiers, and real deep-clean before & after.',
    'work.zoomAria': 'Enlarge custom PC build photo',
    'work.viewTabAria': 'Build gallery photos',
    'work.vRed': 'Red Studio',
    'work.vClean': 'Interior',
    'work.vParts': 'Parts',
    'work.vAngled': 'Angled',
    'work.alt1':
      'Matte black custom PC build under red studio lighting with Noctua NH-D15 chromax.black and ASUS TUF Radeon GPU',
    'work.alt2':
      'Open-panel daylight view of finished custom PC build showing Radeon TUF GPU and Fractal airflow fans',
    'work.alt3':
      'High-end build components on workbench: Seasonic Focus GX-1000, Noctua NH-D15 chromax.black, MSI X870E Tomahawk, RX 9070 XT',
    'work.alt4':
      'Angled studio view of completed black desktop build under red and blue lighting',
    'work.lbAria': 'Build photo preview',
    'work.lbClose': 'Close',
    'work.bTitle': 'Matte Black Custom Build',
    'work.bDesc':
      'Assembled for gaming and heavy daily work with quiet dual-tower cooling and routed cables. Built in 2–4 days from your parts or ours.',
    'work.k1': 'Cooler',
    'work.k2': 'Graphics',
    'work.k3': 'Board',
    'work.k4': 'Power',
    'work.bCta': 'Request build in this budget',

    'budget.label': 'Target build budget',
    'budget.t1Label': '250–400k Ft',
    'budget.t1Desc': 'Solid 1080p gaming, study, and everyday desktop performance.',
    'budget.t1Prefill': 'I would like a custom PC build around 250–400k Ft. Intended use: ',
    'budget.t2Label': '400–650k Ft',
    'budget.t2Desc': 'High-refresh 1440p gaming and creator builds with quiet airflow.',
    'budget.t2Prefill': 'I would like a custom PC build around 400–650k Ft. Intended use: ',
    'budget.t3Label': '650k+ Ft',
    'budget.t3Desc': 'High-end 4K gaming or heavy workstation builds tailored to your spec.',
    'budget.t3Prefill': 'I would like a custom PC build above 650k Ft. Intended use: ',

    'work.baH': 'Cleaning: Before & After',
    'work.baSub': 'Drag the slider to compare the desktop before and after deep dust removal.',
    'work.before': 'Before',
    'work.after': 'After',
    'work.sliderAria': 'Before and after cleaning comparison slider',
    'work.dirtyAlt': 'Dusty Intel and GeForce GTX desktop interior covered in cobwebs before cleaning',
    'work.cleanAlt': 'Spotless Intel and GeForce GTX desktop interior after deep cleaning',
    'work.coolingTitle': 'Why dust removal and Arctic MX-6 paste matter',
    'work.coolingBody':
      'Dust buildup on filters, fan blades, and heatsinks restricts airflow, forcing fans to spin louder while pushing CPUs closer to thermal throttling. Deep cleaning paired with fresh Arctic MX-6 thermal paste restores proper airflow, improves heat transfer, and keeps the system noticeably quieter and more stable under load.',

    'contact.title': 'Contact',
    'contact.sub': "Send your machine's details or reach us directly on Instagram.",
    'contact.directH': 'Location, coverage & payment',
    'contact.directP':
      'Drop-off and pickup in Hódmezővásárhely by appointment. Car pickup available around Szeged, Makó, Szentes, Orosháza, and nearby towns with travel terms agreed upfront.',
    'contact.coverageLabel': 'Pickup area',
    'contact.coverageList': 'Hódmezővásárhely · Szeged · Makó · Szentes · Orosháza',
    'contact.paymentLabel': 'Payment',
    'contact.paymentValue': 'Cash · Bank transfer',
    'contact.lt': 'Facebook & HardverApró (Linktree)',

    'form.name': 'Name',
    'form.namePh': 'Alex Kovacs',
    'form.email': 'Email',
    'form.emailPh': 'alex@example.com',
    'form.service': 'Service',
    'form.opt0': 'Choose a service…',
    'form.opt.cleaning': 'PC internal cleaning (3,000 Ft)',
    'form.opt.repaste': 'CPU repasting with Arctic MX-6 (4,000 Ft)',
    'form.opt.upgrade': 'Hardware upgrade / replacement (3,000 – 5,000 Ft)',
    'form.opt.windows': 'Windows 10 / 11 reinstall (4,000 Ft)',
    'form.opt.maintenance': 'System upkeep / virus removal (2,000 Ft)',
    'form.opt.build': 'Custom PC build (by quote)',
    'form.opt.console': 'Console cleaning & check (by quote)',
    'form.opt.diagnostics': 'Fault check / diagnostics (2,000 Ft)',
    'form.msg': 'Details',
    'form.msgPh': 'Tell us about your PC, issue, or desired build…',
    'form.send': 'Send Request',
    'form.sending': 'Sending…',
    'form.okTitle': 'Request sent',
    'form.okDesc': 'Thanks for reaching out. We received your message and will reply shortly.',
    'form.again': 'Send another message',

    'err.name': 'Please enter at least 2 characters.',
    'err.email': 'Please enter a valid email address.',
    'err.service': 'Please choose a service.',
    'err.msg': 'Please enter between 10 and 1500 characters.',
    'err.cooldown': 'Please wait a minute before sending another request.',
    'err.bot': 'Submission blocked by spam protection. Please reload and try again.',
    'err.noEndpoint':
      'Form delivery is not connected yet. Please message us on Instagram (@redline_pc_hun).',
    'err.network': 'Could not send right now. Check your connection or message us on Instagram.',

    'sum.name': 'Name',
    'sum.email': 'Email',
    'sum.service': 'Service',
    'sum.msg': 'Details',

    'footer.copy': '© 2026 RedlinePC · Hódmezővásárhely',
  },
};
