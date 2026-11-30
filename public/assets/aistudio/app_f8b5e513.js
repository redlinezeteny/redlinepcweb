/* ==========================================================================
   ÉRTESÍTÉSEK BEÁLLÍTÁSA — Válassz EGYET publikálás előtt:
   1) Web3Forms (Ajánlott, ingyenes 250/hó e-mailre): másold ide az Access Key-t
   2) Formspree vagy saját Cloudflare Worker URL (pl. Discordhoz)
   ========================================================================== */
const CONTACT_CONFIG = {
  web3formsKey: '1d3000d4-ee00-4c9b-b761-80251f3d5c0d',   // pl. ''
  endpointUrl: ''     // pl. 'https://formspree.io/f/xxxxxxxx' vagy 'https://redlinepc-notify.xxx.workers.dev'
};

/* 3 High-Res Build Photos for Hero Slideshow & Our Work Gallery */
const BUILD_GALLERY = [
  { baseName: 'build-1', posClass: 'pos-red', labelKey: 'home.slide1', altKey: 'work.alt1' },
  { baseName: 'build-2', posClass: 'pos-white', labelKey: 'home.slide2', altKey: 'work.alt2' },
  { baseName: 'build-3', posClass: 'pos-boxes', labelKey: 'home.slide3', altKey: 'work.alt3' }
];

/* Pre-paint theme & language initialization */
(function () {
  var t = localStorage.getItem('redlinepc_theme') === 'dark' ? 'dark' : 'light';
  var l = localStorage.getItem('redlinepc_lang') === 'hu' ? 'hu' : 'en';
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.setAttribute('lang', l);
})();

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const ALLOWED_SERVICES = ['cleaning', 'repaste', 'upgrade', 'ssd', 'windows', 'build'];
  const COOLDOWN_MS = 60000;
  const MIN_HUMAN_TIME_MS = 2000;
  const LAST_SUBMIT_KEY = 'redlinepc_last_submit';
  const PAGE_BOOT_TIME = Date.now();

  const COPY = {
    en: {
      'meta.title': 'RedlinePC - Fast. Clean. Stable.',
      'a11y.skip': 'Skip to content',
      'a11y.primaryNav': 'Primary navigation',
      'a11y.mobileNav': 'Mobile navigation',
      'a11y.langSwitch': 'Language switcher',
      'a11y.themeToggle': 'Toggle light or dark theme',
      'a11y.menuOpen': 'Menu',

      'nav.home': 'Overview',
      'nav.services': 'Services',
      'nav.work': 'Our Work',
      'nav.contact': 'Contact',

      'home.title': 'Fast. Clean. Stable.',
      'home.sub': 'Desktop PC cleaning, repasting, upgrades, and custom builds. Handled one machine at a time, by appointment.',
      'home.cta1': 'Book a service',
      'home.cta2': 'See what we do',
      'home.tag': 'Fast. Clean. Stable.',
      'home.carouselAria': 'Our Work showcase',
      'home.dotsAria': 'Showcase slides',
      'home.slide1': 'Noctua NH-D15 · RX 9070 XT ›',
      'home.slide2': 'Clean Airflow · Routed Cables ›',
      'home.slide3': 'Quality Parts · Built to Spec ›',
      'home.f1Title': 'Desktops only',
      'home.f1Desc': "Focused strictly on tower PCs. We don't service laptops or open graphics cards.",
      'home.f2Title': 'Agreed upfront',
      'home.f2Desc': 'Fair quotes discussed in advance, with in-person drop-off and pickup by schedule.',
      'home.f3Title': 'Built to your spec',
      'home.f3Desc': 'Custom configurations assembled around your budget, not off-the-shelf compromises.',

      'services.title': 'Services',
      'services.sub': 'Clear pricing agreed before work starts.',
      'services.s1T': 'PC Cleaning',
      'services.s1D': 'Full dust removal from filters, fan blades, and heatsinks.',
      'services.s2T': 'CPU Repasting',
      'services.s2D': 'Old paste cleaned off and replaced to bring processor temperatures down.',
      'services.s3T': 'Hardware Upgrades',
      'services.s3D': 'RAM, SSD, GPU, and power supply installation with tidy cabling.',
      'services.s4T': 'HDD to SSD',
      'services.s4D': 'Replace slow mechanical drives with solid-state storage.',
      'services.s5T': 'Windows Reinstall',
      'services.s5D': 'Clean OS installation, drivers, and basic system upkeep.',
      'services.s6T': 'Custom PC Build',
      'services.s6D': 'Part selection, assembly, cable management, and testing.',
      'services.pick': 'Request',
      'services.okH': 'In-person service',
      'services.okP': 'Drop-off and pickup arranged individually by appointment.',
      'services.noH': 'Not undertaken',
      'services.noP': 'Laptop repairs and graphics card disassembly or repasting.',

      'work.title': 'Our Work',
      'work.sub': 'Recent custom build and real deep-clean before & after.',
      'work.zoomAria': 'Enlarge custom PC build photo',
      'work.viewTabAria': 'Build gallery photos',
      'work.vRed': 'Red Studio',
      'work.vClean': 'Interior',
      'work.vParts': 'Parts',
      'work.alt1': 'Matte black custom PC build under red studio lighting with Noctua NH-D15 chromax.black and ASUS TUF Radeon GPU',
      'work.alt2': 'Open-panel daylight view of finished custom PC build showing Radeon TUF GPU and Fractal airflow fans',
      'work.alt3': 'High-end build components on workbench: Seasonic Focus GX-1000, Noctua NH-D15 chromax.black, MSI X870E Tomahawk, RX 9070 XT',
      'work.lbAria': 'Build photo preview',
      'work.lbClose': 'Close',
      'work.bTitle': 'Matte Black Custom Build',
      'work.bDesc': 'Assembled for gaming and heavy daily work with quiet dual-tower cooling and routed cables.',
      'work.k1': 'Cooler',
      'work.k2': 'Graphics',
      'work.k3': 'Board',
      'work.k4': 'Power',
      'work.bCta': 'Order a similar build',
      'work.baH': 'Cleaning: Before & After',
      'work.baSub': 'Drag the slider to compare the desktop before and after deep dust removal.',
      'work.before': 'BEFORE',
      'work.after': 'AFTER',
      'work.sliderAria': 'Before and after slider',
      'work.dirtyAlt': 'Dusty Intel & GeForce GTX desktop interior covered in cobwebs before cleaning',
      'work.cleanAlt': 'Spotless Intel & GeForce GTX desktop interior after deep cleaning',

      'contact.title': 'Contact',
      'contact.sub': "Send your machine's details or reach us directly on Instagram.",
      'contact.directH': 'Direct channels',
      'contact.directP': 'Drop-off and pickup are arranged by message. Reach us on:',
      'contact.lt': 'Facebook & HardverApró (Linktree) ↗',

      'form.name': 'Name',
      'form.namePh': 'Alex Kovacs',
      'form.email': 'Email',
      'form.emailPh': 'alex@example.com',
      'form.service': 'Service',
      'form.opt0': 'Choose a service…',
      'form.opt1': 'PC Cleaning',
      'form.opt2': 'CPU Repasting',
      'form.opt3': 'Hardware Upgrades',
      'form.opt4': 'HDD to SSD',
      'form.opt5': 'Windows Reinstall',
      'form.opt6': 'Custom PC Build',
      'form.msg': 'Details',
      'form.msgPh': 'What does your PC need?',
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
      'err.noEndpoint': 'Form delivery is not connected yet. Please message us on Instagram (@redline_pc_hun).',
      'err.network': 'Could not send right now. Check your connection or message us on Instagram.',

      'sum.name': 'Name',
      'sum.email': 'Email',
      'sum.service': 'Service',
      'sum.msg': 'Details',

      'footer.copy': '© 2026 RedlinePC'
    },
    hu: {
      'meta.title': 'RedlinePC - Gyors. Tiszta. Stabil.',
      'a11y.skip': 'Ugrás a tartalomra',
      'a11y.primaryNav': 'Fő navigáció',
      'a11y.mobileNav': 'Mobil navigáció',
      'a11y.langSwitch': 'Nyelvváltó',
      'a11y.themeToggle': 'Világos és sötét mód váltása',
      'a11y.menuOpen': 'Menü',

      'nav.home': 'Áttekintés',
      'nav.services': 'Szolgáltatások',
      'nav.work': 'Munkáink',
      'nav.contact': 'Kapcsolat',

      'home.title': 'Gyors. Tiszta. Stabil.',
      'home.sub': 'Asztali PC tisztítás, pasztázás, bővítés és egyedi gépépítés. Egy gép egyszerre, előzetes egyeztetéssel.',
      'home.cta1': 'Időpontot kérek',
      'home.cta2': 'Szolgáltatások',
      'home.tag': 'Gyors. Tiszta. Stabil.',
      'home.carouselAria': 'Munkáink bemutató',
      'home.dotsAria': 'Bemutató diák',
      'home.slide1': 'Noctua NH-D15 · RX 9070 XT ›',
      'home.slide2': 'Tiszta szellőzés · Kábelezés ›',
      'home.slide3': 'Minőségi alkatrészek ›',
      'home.f1Title': 'Csak asztali gépek',
      'home.f1Desc': 'Kizárólag asztali konfigurációkkal foglalkozunk. Laptopot és videokártya-bontást nem vállalunk.',
      'home.f2Title': 'Előre egyeztetve',
      'home.f2Desc': 'Korrekt árak megbeszélés szerint, személyes átadással és átvétellel.',
      'home.f3Title': 'Igényre szabva',
      'home.f3Desc': 'Egyedi összeállítások a te keretedhez igazítva, bolti kompromisszumok nélkül.',

      'services.title': 'Szolgáltatások',
      'services.sub': 'Átlátható feltételek, munka előtt egyeztetve.',
      'services.s1T': 'PC tisztítás',
      'services.s1D': 'Porszűrők, ventilátorok és hűtőbordák teljes portalanítása.',
      'services.s2T': 'CPU újrapasztázás',
      'services.s2D': 'Régi paszta eltávolítása és friss paszta felvitele az alacsonyabb hőfokért.',
      'services.s3T': 'Hardveres bővítés',
      'services.s3D': 'RAM, SSD, videokártya és tápegység beépítése rendezett kábelezéssel.',
      'services.s4T': 'HDD → SSD csere',
      'services.s4D': 'Lassú merevlemez lecserélése gyors SSD-re.',
      'services.s5T': 'Windows újratelepítés',
      'services.s5D': 'Tiszta rendszertelepítés, driverek és alap karbantartás.',
      'services.s6T': 'Egyedi PC-építés',
      'services.s6D': 'Alkatrész-választás, összeszerelés, kábelmenedzsment és tesztelés.',
      'services.pick': 'Kiválasztás',
      'services.okH': 'Személyes átvétel',
      'services.okP': 'Átadás és átvétel minden esetben egyéni megbeszélés szerint.',
      'services.noH': 'Amit nem vállalunk',
      'services.noP': 'Laptop szerviz, valamint videokártyák megbontása és pasztázása.',

      'work.title': 'Munkáink',
      'work.sub': 'Egyedi építés és valódi belső takarítás előtte–utána.',
      'work.zoomAria': 'Egyedi PC-építés fotó nagyítása',
      'work.viewTabAria': 'Építési fotók',
      'work.vRed': 'Piros fény',
      'work.vClean': 'Belső',
      'work.vParts': 'Alkatrészek',
      'work.alt1': 'Fekete egyedi PC piros stúdió világításban Noctua NH-D15 chromax.black hűtővel és ASUS TUF Radeon kártyával',
      'work.alt2': 'Elkészült egyedi számítógép nyitott oldallappal, Radeon TUF videokártyával és Fractal ventilátorokkal',
      'work.alt3': 'Prémium alkatrészek építés előtt: Seasonic Focus GX-1000, Noctua NH-D15 chromax.black, MSI X870E Tomahawk, RX 9070 XT',
      'work.lbAria': 'Fotó előnézet',
      'work.lbClose': 'Bezárás',
      'work.bTitle': 'Letisztult fekete építés',
      'work.bDesc': 'Játékra és munkára összerakva, halk kéttornyos hűtéssel és elrejtett kábelezéssel.',
      'work.k1': 'Hűtés',
      'work.k2': 'Grafika',
      'work.k3': 'Alaplap',
      'work.k4': 'Tápegység',
      'work.bCta': 'Hasonló gépet kérek',
      'work.baH': 'Takarítás: Előtte és utána',
      'work.baSub': 'Húzd el a csúszkát, és nézd meg a különbséget a teljes portalanítás előtt és után.',
      'work.before': 'ELŐTTE',
      'work.after': 'UTÁNA',
      'work.sliderAria': 'Előtte és utána csúszka',
      'work.dirtyAlt': 'Poros és pókhálós Intel és GeForce GTX gép belseje takarítás előtt',
      'work.cleanAlt': 'Patyolattiszta Intel és GeForce GTX gép belseje takarítás után',

      'contact.title': 'Kapcsolat',
      'contact.sub': 'Írd meg a géped adatait, vagy keress minket Instagramon.',
      'contact.directH': 'Közvetlen elérhetőségek',
      'contact.directP': 'Az átvétel időpontját üzenetben egyeztetjük:',
      'contact.lt': 'Facebook és HardverApró (Linktree) ↗',

      'form.name': 'Név',
      'form.namePh': 'Kovács Ádám',
      'form.email': 'E-mail',
      'form.emailPh': 'adam@pelda.hu',
      'form.service': 'Szolgáltatás',
      'form.opt0': 'Válassz szolgáltatást…',
      'form.opt1': 'PC tisztítás',
      'form.opt2': 'CPU újrapasztázás',
      'form.opt3': 'Hardveres bővítés',
      'form.opt4': 'HDD → SSD csere',
      'form.opt5': 'Windows újratelepítés',
      'form.opt6': 'Egyedi PC-építés',
      'form.msg': 'Részletek',
      'form.msgPh': 'Miben segíthetünk?',
      'form.send': 'Küldés',
      'form.sending': 'Küldés…',
      'form.okTitle': 'Üzenet elküldve',
      'form.okDesc': 'Köszönjük a megkeresést! Hamarosan válaszolunk a részletekkel.',
      'form.again': 'Új üzenet írása',

      'err.name': 'Legalább 2 karaktert adj meg.',
      'err.email': 'Érvényes e-mail címet adj meg.',
      'err.service': 'Válassz szolgáltatást.',
      'err.msg': 'Legalább 10 és legfeljebb 1500 karaktert írj.',
      'err.cooldown': 'Kérjük, várj egy percet a következő üzenet előtt.',
      'err.bot': 'A spamvédelem blokkolta a küldést. Töltsd újra az oldalt.',
      'err.noEndpoint': 'Az űrlap még nincs összekötve. Írj nekünk Instagramon (@redline_pc_hun).',
      'err.network': 'Hiba történt küldés közben. Próbáld újra vagy írj Instagramon.',

      'sum.name': 'Név',
      'sum.email': 'E-mail',
      'sum.service': 'Szolgáltatás',
      'sum.msg': 'Részletek',

      'footer.copy': '© 2026 RedlinePC'
    }
  };

  let lang = localStorage.getItem('redlinepc_lang') === 'hu' ? 'hu' : 'en';
  let theme = localStorage.getItem('redlinepc_theme') === 'dark' ? 'dark' : 'light';
  let triedSubmit = false;
  let isSending = false;
  let buildViewIdx = 0;
  let slideIdx = 0;
  let slideTimer = null;

  const t = (k) => (COPY[lang] && COPY[lang][k]) || COPY.en[k] || k;

  function cleanInput(str, singleLine) {
    let cleaned = String(str || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    if (singleLine) {
      cleaned = cleaned.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ');
    }
    return cleaned.trim();
  }

  function loadWithCandidates(imgEl, baseNames, onAllFail) {
    const names = Array.isArray(baseNames) ? baseNames : [baseNames];
    const candidates = [];
    names.forEach((name) => {
      candidates.push(`${name}.jpg`, `${name}.jpeg`, `${name}.png`, `${name}.webp`);
      candidates.push(`images/${name}.jpg`, `images/${name}.png`);
    });
    let idx = 0;
    imgEl.onerror = function () {
      idx += 1;
      if (idx < candidates.length) {
        imgEl.src = candidates[idx];
      } else {
        imgEl.onerror = null;
        if (onAllFail) onAllFail();
      }
    };
    imgEl.src = candidates[0];
  }

  /* Hero Slideshow */
  const showcaseEl = document.getElementById('hero-showcase');
  const trackEl = document.getElementById('showcase-track');
  const captionEl = document.getElementById('showcase-caption');
  const dotsEl = document.getElementById('showcase-dots');

  function buildShowcase() {
    if (!trackEl || !dotsEl || !BUILD_GALLERY.length) return;
    trackEl.textContent = '';
    dotsEl.textContent = '';

    BUILD_GALLERY.forEach((slide, i) => {
      const slideDiv = document.createElement('div');
      slideDiv.className = 'hero-slide' + (i === 0 ? ' is-active' : '');

      const zoomDiv = document.createElement('div');
      zoomDiv.className = 'slide-zoom';

      const img = document.createElement('img');
      img.alt = t(slide.altKey);
      img.dataset.slideAlt = slide.altKey;
      img.className = `slide-media ${slide.posClass}`;
      loadWithCandidates(img, slide.baseName);
      zoomDiv.appendChild(img);

      slideDiv.appendChild(zoomDiv);
      trackEl.appendChild(slideDiv);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot-btn';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.setAttribute('aria-label', `${i + 1} / ${BUILD_GALLERY.length}`);
      dot.addEventListener('click', () => {
        showSlide(i);
        restartSlideTimer();
      });
      dotsEl.appendChild(dot);
    });

    updateShowcaseCaption();
  }

  function updateShowcaseCaption() {
    if (!captionEl || !BUILD_GALLERY[slideIdx]) return;
    captionEl.textContent = t(BUILD_GALLERY[slideIdx].labelKey);
  }

  function showSlide(nextIdx) {
    const slides = trackEl ? trackEl.querySelectorAll('.hero-slide') : [];
    const dots = dotsEl ? dotsEl.querySelectorAll('.dot-btn') : [];
    if (!slides.length) return;

    slideIdx = (nextIdx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === slideIdx));
    dots.forEach((d, i) => d.setAttribute('aria-selected', i === slideIdx ? 'true' : 'false'));
    updateShowcaseCaption();
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function startSlideTimer() {
    if (reducedMotion || BUILD_GALLERY.length < 2) return;
    stopSlideTimer();
    slideTimer = setInterval(() => showSlide(slideIdx + 1), 4600);
  }

  function stopSlideTimer() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function restartSlideTimer() {
    stopSlideTimer();
    startSlideTimer();
  }

  if (showcaseEl) {
    showcaseEl.addEventListener('mouseenter', stopSlideTimer);
    showcaseEl.addEventListener('mouseleave', startSlideTimer);
    showcaseEl.addEventListener('focusin', stopSlideTimer);
    showcaseEl.addEventListener('focusout', startSlideTimer);
  }

  function setLang(next) {
    lang = next === 'hu' ? 'hu' : 'en';
    localStorage.setItem('redlinepc_lang', lang);
    document.documentElement.lang = lang;
    document.title = t('meta.title');

    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-slide-alt]').forEach((el) => { el.setAttribute('alt', t(el.dataset.slideAlt)); });

    const bImgEl = document.getElementById('build-img');
    if (bImgEl && BUILD_GALLERY[buildViewIdx]) {
      bImgEl.alt = t(BUILD_GALLERY[buildViewIdx].altKey);
    }

    const baDirty = document.querySelector('#ba-before img');
    if (baDirty) baDirty.alt = t('work.dirtyAlt');
    const baClean = document.querySelector('#ba-after img');
    if (baClean) baClean.alt = t('work.cleanAlt');

    const introTag = document.getElementById('intro-tagline');
    if (introTag) introTag.textContent = t('home.tag');

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });

    updateShowcaseCaption();
    if (triedSubmit) validate(false);
  }

  function setTheme(next) {
    theme = next === 'dark' ? 'dark' : 'light';
    localStorage.setItem('redlinepc_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('sun').classList.toggle('is-hidden', theme !== 'dark');
    document.getElementById('moon').classList.toggle('is-hidden', theme === 'dark');
  }

  /* Startup Intro */
  const curtain = document.getElementById('intro-curtain');

  function runIntro() {
    if (reducedMotion || !curtain) {
      document.body.classList.add('is-ready');
      if (curtain) curtain.classList.add('is-gone');
      return;
    }
    setTimeout(() => {
      curtain.classList.add('is-leaving');
      document.body.classList.add('is-ready');
      setTimeout(() => curtain.classList.add('is-gone'), 520);
    }, 980);
  }

  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }

  /* Navigation & Drawer */
  const views = ['home', 'services', 'work', 'contact'];
  const drawer = document.getElementById('drawer');
  const menuBtn = document.getElementById('menu-btn');
  const menuOpenIcon = document.getElementById('menu-icon-open');
  const menuCloseIcon = document.getElementById('menu-icon-close');

  function setDrawerState(open) {
    drawer.classList.toggle('open', open);
    document.body.classList.toggle('drawer-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuOpenIcon.classList.toggle('is-hidden', open);
    menuCloseIcon.classList.toggle('is-hidden', !open);
  }

  function closeDrawer() {
    setDrawerState(false);
  }

  function go(view, push) {
    if (push === undefined) push = true;
    if (!views.includes(view)) view = 'home';
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + view));
    document.querySelectorAll('.nav-btn').forEach((n) => {
      if (n.dataset.nav === view) n.setAttribute('aria-current', 'page');
      else n.removeAttribute('aria-current');
    });
    if (view === 'home') startSlideTimer();
    else stopSlideTimer();
    if (push) history.replaceState(null, '', '#' + view);
    closeDrawer();
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      go(el.dataset.nav);
    });
  });

  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (views.includes(h)) go(h, false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 740 && drawer.classList.contains('open')) closeDrawer();
  });

  menuBtn.addEventListener('click', () => setDrawerState(!drawer.classList.contains('open')));

  document.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ALLOWED_SERVICES.includes(btn.dataset.pick)) {
        document.getElementById('i-service').value = btn.dataset.pick;
      }
      resetConfirm();
      go('contact');
      setTimeout(() => document.getElementById('i-name').focus(), 80);
    });
  });

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.getElementById('theme-btn').addEventListener('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));

  /* Our Work Gallery & Lightbox */
  const bImg = document.getElementById('build-img');
  const lb = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lb-media');
  const zoomBtn = document.getElementById('zoom-btn');
  const lbClose = document.getElementById('lb-close');

  function setBuildPhoto(idx) {
    const safeIdx = Number(idx);
    if (!BUILD_GALLERY[safeIdx]) return;
    buildViewIdx = safeIdx;
    document.querySelectorAll('[data-build-view]').forEach((b) => {
      b.setAttribute('aria-selected', Number(b.dataset.buildView) === buildViewIdx ? 'true' : 'false');
    });
    const item = BUILD_GALLERY[buildViewIdx];
    bImg.alt = t(item.altKey);
    loadWithCandidates(bImg, item.baseName);
  }

  document.querySelectorAll('[data-build-view]').forEach((btn) => {
    btn.addEventListener('click', () => setBuildPhoto(btn.dataset.buildView));
  });

  zoomBtn.addEventListener('click', () => {
    lbMedia.textContent = '';
    const clone = bImg.cloneNode(true);
    clone.removeAttribute('id');
    lbMedia.appendChild(clone);
    lb.classList.add('open');
    document.body.classList.add('drawer-open');
    lbClose.focus();
  });

  function closeLb() {
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open');
    document.body.classList.remove('drawer-open');
    zoomBtn.focus();
  }

  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb.classList.contains('open')) closeLb();
      else if (drawer.classList.contains('open')) { closeDrawer(); menuBtn.focus(); }
    }
  });

  /* Before / After Slider */
  const baBefore = document.getElementById('ba-before');
  const baAfter = document.getElementById('ba-after');
  const baLine = document.getElementById('ba-line');
  const baKnob = document.getElementById('ba-knob');
  const baRange = document.getElementById('ba-range');

  function initDesktopBA() {
    baBefore.textContent = '';
    baAfter.textContent = '';

    const dirtyImg = document.createElement('img');
    dirtyImg.alt = t('work.dirtyAlt');
    loadWithCandidates(dirtyImg, ['koszosgep', 'dirty-pc', 'before']);
    baBefore.appendChild(dirtyImg);

    const cleanImg = document.createElement('img');
    cleanImg.alt = t('work.cleanAlt');
    loadWithCandidates(cleanImg, ['tisztagep', 'clean-pc', 'after']);
    baAfter.appendChild(cleanImg);
  }

  function setSplit(val) {
    const p = Math.max(4, Math.min(96, Number(val)));
    baBefore.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    baLine.style.left = p + '%';
    baKnob.style.left = p + '%';
  }

  baRange.addEventListener('input', (e) => setSplit(e.target.value));
  setSplit(50);

  /* Contact Form Validation & Delivery (Web3Forms / Formspree / Worker) */
  const form = document.getElementById('c-form');
  const box = document.getElementById('c-confirm');
  const summary = document.getElementById('c-summary');
  const alertBox = document.getElementById('c-alert');
  const submitBtn = document.getElementById('c-submit');
  const iName = document.getElementById('i-name');
  const iEmail = document.getElementById('i-email');
  const iSrv = document.getElementById('i-service');
  const iMsg = document.getElementById('i-msg');
  const iGotcha = document.getElementById('i-gotcha');

  function showAlert(key) {
    if (!key) {
      alertBox.textContent = '';
      alertBox.classList.add('is-hidden');
      return;
    }
    alertBox.textContent = t(key);
    alertBox.classList.remove('is-hidden');
  }

  function fieldState(fid, eid, errKey) {
    const f = document.getElementById(fid);
    const e = document.getElementById(eid);
    if (errKey) {
      f.classList.add('err');
      e.textContent = t(errKey);
      return false;
    }
    f.classList.remove('err');
    e.textContent = '';
    return true;
  }

  function validate(focusFirst) {
    const cleanName = cleanInput(iName.value, true);
    const cleanEmail = cleanInput(iEmail.value, true).toLowerCase();
    const serviceVal = iSrv.value;
    const cleanMsg = cleanInput(iMsg.value, false);

    const a = fieldState('f-name', 'e-name', cleanName.length >= 2 && cleanName.length <= 80 ? null : 'err.name');
    const b = fieldState('f-email', 'e-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail) && cleanEmail.length <= 120 ? null : 'err.email');
    const c = fieldState('f-service', 'e-service', ALLOWED_SERVICES.includes(serviceVal) ? null : 'err.service');
    const d = fieldState('f-msg', 'e-msg', cleanMsg.length >= 10 && cleanMsg.length <= 1500 ? null : 'err.msg');

    if (focusFirst) {
      if (!a) iName.focus();
      else if (!b) iEmail.focus();
      else if (!c) iSrv.focus();
      else if (!d) iMsg.focus();
    }
    return a && b && c && d;
  }

  [iName, iEmail, iSrv, iMsg].forEach((el) => {
    el.addEventListener('input', () => {
      showAlert(null);
      if (triedSubmit) validate(false);
    });
    el.addEventListener('change', () => {
      showAlert(null);
      if (triedSubmit) validate(false);
    });
  });

  function renderSafeSummary(name, email, serviceLabel, message) {
    summary.textContent = '';
    const rows = [
      [t('sum.name'), name],
      [t('sum.email'), email],
      [t('sum.service'), serviceLabel],
      [t('sum.msg'), message]
    ];
    rows.forEach(([label, val]) => {
      const row = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = label + ': ';
      row.appendChild(strong);
      row.appendChild(document.createTextNode(val));
      summary.appendChild(row);
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSending) return;
    showAlert(null);
    triedSubmit = true;

    if (!validate(true)) return;

    if (iGotcha.value.trim() !== '' || Date.now() - PAGE_BOOT_TIME < MIN_HUMAN_TIME_MS) {
      showAlert('err.bot');
      return;
    }

    const lastSubmit = Number(localStorage.getItem(LAST_SUBMIT_KEY) || '0');
    if (lastSubmit && Date.now() - lastSubmit < COOLDOWN_MS) {
      showAlert('err.cooldown');
      return;
    }

    const w3Key = CONTACT_CONFIG.web3formsKey.trim();
    const customUrl = CONTACT_CONFIG.endpointUrl.trim();
    const hasWeb3 = w3Key.length >= 10;
    const hasCustom = /^https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(customUrl);

    if (!hasWeb3 && !hasCustom) {
      console.info('RedlinePC: Add web3formsKey or endpointUrl in CONTACT_CONFIG (app.js).');
      showAlert('err.noEndpoint');
      return;
    }

    const cleanName = cleanInput(iName.value, true);
    const cleanEmail = cleanInput(iEmail.value, true).toLowerCase();
    const serviceLabel = iSrv.options[iSrv.selectedIndex].textContent;
    const cleanMsg = cleanInput(iMsg.value, false);

    isSending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = t('form.sending');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const targetUrl = hasWeb3 ? 'https://api.web3forms.com/submit' : customUrl;
      const payload = hasWeb3
        ? {
            access_key: w3Key,
            subject: `[RedlinePC] ${serviceLabel} - ${cleanName}`,
            from_name: 'RedlinePC Website',
            name: cleanName,
            email: cleanEmail,
            replyto: cleanEmail,
            service: `${serviceLabel} (${iSrv.value})`,
            message: cleanMsg
          }
        : {
            name: cleanName,
            email: cleanEmail,
            _replyto: cleanEmail,
            service: `${serviceLabel} (${iSrv.value})`,
            message: cleanMsg,
            _subject: `[RedlinePC] ${serviceLabel} - ${cleanName}`,
            _gotcha: ''
          };

      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || (hasWeb3 && !data.success)) {
        throw new Error('HTTP ' + res.status);
      }

      localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
      renderSafeSummary(cleanName, cleanEmail, serviceLabel, cleanMsg);
      form.classList.add('is-hidden');
      box.classList.add('show');
    } catch (err) {
      showAlert('err.network');
    } finally {
      clearTimeout(timeoutId);
      isSending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = t('form.send');
    }
  });

  function resetConfirm() {
    form.classList.remove('is-hidden');
    box.classList.remove('show');
    showAlert(null);
  }

  document.getElementById('c-reset').addEventListener('click', () => {
    form.reset();
    triedSubmit = false;
    fieldState('f-name', 'e-name', null);
    fieldState('f-email', 'e-email', null);
    fieldState('f-service', 'e-service', null);
    fieldState('f-msg', 'e-msg', null);
    resetConfirm();
    iName.focus();
  });

  /* Boot */
  buildShowcase();
  initDesktopBA();
  setBuildPhoto(0);
  setTheme(theme);
  setLang(lang);
  const h = location.hash.slice(1);
  go(views.includes(h) ? h : 'home', false);
  runIntro();
});