import SiteNav from '@/components/SiteNav';
import Countdown from '@/components/Countdown';

const MAIL = 'mailto:nsktijdrijden@wtos.nl?subject=NSK%20Tijdrijden%202026&body=Hallo,%20ik%20heb%20interesse%20in%20sponsoring%20of%20informatie.';

const INFO_CARDS = [
  { num: '01', bar: 'var(--red)', title: 'Wie mag meedoen?', body: 'Alle studenten die momenteel staan ingeschreven aan een Nederlandse universiteit of hogeschool. Ook studenten die in het vorige kalenderjaar zijn afgestudeerd zijn welkom!' },
  { num: '02', bar: 'var(--blue)', title: 'Inschrijving', body: 'Inschrijving verloopt via de website. Let op: plaatsen zijn beperkt! Schrijf je vroeg in om zeker te zijn van deelname. De inschrijving sluit twee weken voor het evenement.' },
  { num: '03', bar: 'var(--red)', title: 'Categorieën', body: 'Vier categorieën: heren mét en zónder tijdritfiets, en dames mét en zónder tijdritfiets. De winnaars ontvangen de rood-wit-blauwe trui.' },
  { num: '04', bar: 'var(--blue)', title: 'Tijdritfiets of racefiets?', body: 'Je kiest zelf met welke fiets je start. Er zijn aparte categorieën voor deelnemers mét en zónder tijdritfiets, zodat het eerlijk blijft voor iedereen.' },
  { num: '05', bar: 'var(--red)', title: 'Locatie', body: 'Willem-Alexanderbaan, Zevenhuizen. Het vlakke parcours loopt rondom de roeibaan — bij de vorige editie werd er gemiddeld 47 km/u gereden!' },
  { num: '06', bar: 'var(--blue)', title: 'Format', body: 'Individueel tijdrijden — één voor één starten met tussenpose. Elke deelnemer rijdt twee rondes (10,4 km totaal). De snelste tijd wint.' },
];

const TIMELINE = [
  { time: '07:30', title: 'Terrein open', desc: 'Aankomst deelnemers, ophalen startnummers en registratie', filled: true },
  { time: '08:30', title: 'Opwarmen', desc: 'Opwarmparcours beschikbaar voor alle deelnemers' },
  { time: '09:00', title: 'Start tijdritten dames', desc: 'Individuele starts met 60 seconden tussenpose' },
  { time: '10:30', title: 'Start tijdritten heren', desc: 'Individuele starts met 60 seconden tussenpose' },
  { time: '13:00', title: 'Verwachte finish', desc: 'Alle deelnemers hebben hun rondes gereden' },
  { time: '14:00', title: 'Prijsuitreiking', desc: 'Uitreiking van de rood-wit-blauwe truien en podiumceremonie' },
  { time: '15:00', title: 'Borrel & afterparty', desc: 'Feest voor deelnemers, bezoekers en sponsors', filled: true },
];

const PARCOURS_STATS = [
  { k: 'Rondelengte', d: 'Rondom de roeibaan — één grote lus', v: '5,2 km' },
  { k: 'Totale afstand', d: 'Twee rondes per deelnemer', v: '10,4 km' },
  { k: 'Hoogteverschil', d: 'Vrijwel vlak — pure power & aero', v: '10 m' },
  { k: 'Verharding', d: 'Glad wegdek rondom de gehele baan', v: 'Asfalt' },
  { k: 'Topsnelheid', d: 'Gemiddelde rondetijd editie 2024', v: '47+ km/u' },
];

const PACKAGES = [
  {
    tier: 'Pakket 1', name: 'Supporter', price: '€ 500,-',
    stripe: { background: 'var(--red)' }, priceColor: 'var(--red)', btnBg: 'var(--red)',
    mail: 'mailto:nsktijdrijden@wtos.nl?subject=Sponsoring%20%E2%80%94%20Pakket%201%20Supporter&body=Hallo,%20wij%20hebben%20interesse%20in%20het%20Supporter-pakket%20(%E2%82%AC500).',
    features: ['Vermelding met logo op social media', 'Vermelding met logo op de NSK website', 'Vermelding met logo in deelnemermails', 'Vlag of spandoeken bij het evenement'],
  },
  {
    tier: 'Pakket 2', name: 'Parcours sponsor', price: '€ 900,-',
    stripe: { background: '#fff', boxShadow: 'inset 0 -1px 0 #e0e0e0' }, priceColor: 'var(--ink)', btnBg: 'var(--ink)',
    mail: 'mailto:nsktijdrijden@wtos.nl?subject=Sponsoring%20%E2%80%94%20Pakket%202%20Parcours&body=Hallo,%20wij%20hebben%20interesse%20in%20het%20Parcours-sponsorpakket%20(%E2%82%AC900).',
    features: ['Alles uit Pakket 1', 'Uitgebreide advertentie in deelnemermails', 'Uitgebreide advertentie op social media (aparte post)', 'Logo op het podiumbord bij de prijsuitreiking'],
  },
  {
    tier: 'Pakket 3', name: 'Event sponsor', price: '€ 1.250,-',
    stripe: { background: 'var(--blue)' }, priceColor: 'var(--blue)', btnBg: 'var(--blue)',
    mail: 'mailto:nsktijdrijden@wtos.nl?subject=Sponsoring%20%E2%80%94%20Pakket%203%20Event&body=Hallo,%20wij%20hebben%20interesse%20in%20het%20Event-sponsorpakket%20(%E2%82%AC1.250).',
    features: ['Alles uit Pakket 1 & 2', 'Advertentie in de promotievideo en aftermovie', 'Optionele bedrijfsstand bij de inschrijfzone', 'Mogelijkheid tot het uitreiken van prijzen'],
  },
  {
    tier: 'Pakket 4', name: 'Materiaal sponsor', price: 'In overleg',
    stripe: { background: '#555' }, priceColor: '#555', btnBg: '#555',
    mail: 'mailto:nsktijdrijden@wtos.nl?subject=Sponsoring%20%E2%80%94%20Materiaal%2Fmaatwerk&body=Hallo,%20wij%20denken%20aan%20een%20materiaal-%20of%20maatwerksamenwerking.',
    features: ['Volledig op maat samengesteld pakket', 'Ideaal voor materiële bijdragen', 'Direct overleg met de organisatie', 'Andere ideeën? We denken graag mee!'],
  },
];

const CLUBS = [
  {
    abbr: 'WTOS', name: 'WTOS Delft', logo: '/images/wtos-logo.png',
    site: 'https://wtos.nl', siteLabel: 'wtos.nl',
    siteStyle: { color: 'var(--blue)', borderColor: 'rgba(33,70,139,0.35)', background: 'rgba(33,70,139,0.07)' },
    insta: 'https://instagram.com/wtos_delft', instaLabel: '@wtos_delft',
    body: 'WTOS is de studentenwielervereniging van de TU Delft. Onze leden fietsen op alle niveaus — van recreatief tot internationaal wedstrijdniveau — op de weg, mountainbike en crossfiets. We organiseren het hele jaar door trainingen, wedstrijden, trainingskampen en sociale activiteiten.',
  },
  {
    abbr: 'DOM', name: 'Domrenner Utrecht', logo: '/images/domrenner-logo.png',
    site: 'https://domrenner.nl', siteLabel: 'domrenner.nl',
    siteStyle: { color: 'var(--red)', borderColor: 'rgba(174,28,40,0.35)', background: 'rgba(174,28,40,0.07)' },
    insta: 'https://instagram.com/uswv.domrenner', instaLabel: '@uswv.domrenner',
    body: 'Domrenner is de studentenwielervereniging van de Universiteit Utrecht. Met een actieve gemeenschap van fietsliefhebbers organiseren we het hele jaar door evenementen, ritten en trainingen voor studenten op alle niveaus.',
  },
];

const PEOPLE = [
  { initials: 'RB', name: 'Ruben Boelhouwer', role: 'Organisatie — WTOS Delft', tel: '+31627566531', telLabel: '+31 6 27566531' },
  { initials: 'SB', name: 'Sem van Baarle', role: 'Organisatie — Domrenner Utrecht', tel: '+31641871813', telLabel: '+31 6 41871813' },
];

const SOCIALS = [
  ['wtos.nl', 'https://wtos.nl'],
  ['domrenner.nl', 'https://domrenner.nl'],
  ['@wtos_delft', 'https://instagram.com/wtos_delft'],
  ['@uswv.domrenner', 'https://instagram.com/uswv.domrenner'],
];

const STRAVA_URL = 'https://www.strava.com/routes/3481696443835607068';

function FlagMark({ className }) {
  return (
    <span className={`flag-mark${className ? ' ' + className : ''}`}>
      <span className="r"></span>
      <span className="w"></span>
      <span className="b"></span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <SiteNav />

      {/* HERO */}
      <header className="hero" id="top">
        <div className="hero-flag"></div>
        <img className="hero-photo" src="/images/IMG_3013.jpg" alt="Tijdrijder op de Willem-Alexanderbaan" />
        <div className="hero-shade"></div>
        <div className="hero-content">
          <div className="wrap hero-inner">
            <span className="eyebrow">26 september 2026 · Zevenhuizen</span>
            <h1 className="hero-title display">
              NATIONAAL<br />STUDENTEN<br />
              <span className="accent">KAMPIOENSCHAP</span><br />TIJDRIJDEN
            </h1>
            <p className="hero-sub">
              Studentenwielerverenigingen WTOS Delft en Domrenner Utrecht organiseren het meest
              prestigieuze tijdrit-kampioenschap voor studenten in Nederland.
            </p>
            <Countdown />
            <div className="hero-cta">
              <a href="#deelnemers" className="btn btn-primary">Schrijf je in →</a>
              <a href="#sponsors" className="btn btn-ghost-light">Word sponsor</a>
            </div>
          </div>
        </div>
      </header>

      {/* STATS STRIP */}
      <div className="stats-strip">
        <div className="wrap">
          <div className="stats-grid">
            <div className="stat-cell"><div className="stat-num">130+</div><div className="stat-lab">Deelnemers</div></div>
            <div className="stat-cell"><div className="stat-num">10,4 km</div><div className="stat-lab">Per deelnemer</div></div>
            <div className="stat-cell"><div className="stat-num">47+ km/u</div><div className="stat-lab">Topsnelheid</div></div>
            <div className="stat-cell"><div className="stat-num">26 sep</div><div className="stat-lab">2026</div></div>
          </div>
        </div>
      </div>

      {/* DEELNEMERS */}
      <section id="deelnemers" className="sec-white">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Voor deelnemers</span>
            <h2 className="sec-title">Alles wat je<br />moet weten</h2>
            <p className="sec-sub">
              Doe mee aan het grootste studentenkampioenschap tijdrijden van Nederland. Hieronder vind
              je alle informatie die je nodig hebt als deelnemer.
            </p>
          </div>
          <div className="card-grid">
            {INFO_CARDS.map((c) => (
              <div className="info-card" key={c.title} style={{ '--bar': c.bar }}>
                <div className="ic"></div>
                <span className="num">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
          <div className="banner">
            <img src="/images/IMG_4576.jpg" alt="Deelnemer tijdens het tijdrijden" />
            <div className="banner-shade"></div>
            <div className="banner-body">
              <h3>Klaar om te starten?</h3>
              <p>Inschrijving opent binnenkort — houd onze socials in de gaten.</p>
              <a className="btn btn-primary" href="mailto:nsktijdrijden@wtos.nl?subject=NSK%20Tijdrijden%202026%20%E2%80%94%20Deelname&body=Hallo,%20ik%20heb%20interesse%20om%20deel%20te%20nemen%20aan%20het%20NSK%20Tijdrijden%202026.">
                Hou mij op de hoogte
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMMA */}
      <section id="programma" className="sec-off">
        <div className="wrap layout-2col">
          <div>
            <div className="sec-head">
              <span className="eyebrow">26 september 2026</span>
              <h2 className="sec-title">Programma<br />van de dag</h2>
            </div>
            <div className="timeline">
              {TIMELINE.map((item) => (
                <div className="tl-item" key={item.time}>
                  <div className="tl-line"></div>
                  <div className="tl-time">{item.time}</div>
                  <div className={`tl-dot${item.filled ? ' filled' : ''}`}></div>
                  <div>
                    <div className="tl-title">{item.title}</div>
                    <div className="tl-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="loc-card">
            <div className="label">Locatie-info</div>
            <div className="loc-photo">
              <img src="/images/IMG_1435-d8c82ca6.jpg" alt="Willem-Alexanderbaan" />
            </div>
            <h3>Willem-Alexanderbaan</h3>
            <address>
              Rottebandreef, 2761 BB Zevenhuizen<br />
              Goed bereikbaar per auto en OV.<br />
              Gratis parkeren op het terrein.
            </address>
            <div className="spec-box">
              <div className="label">Parcours stats</div>
              <div className="spec-row"><span className="k">Rondelengte</span><span className="v">5,2 km</span></div>
              <div className="spec-row"><span className="k">Rondes per deelnemer</span><span className="v">2</span></div>
              <div className="spec-row"><span className="k">Hoogteverschil</span><span className="v">Vlak</span></div>
              <div className="spec-row"><span className="k">Topsnelheid</span><span className="v">47+ km/u</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section id="parcours" className="sec-white">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow center">Het parcours</span>
            <h2 className="sec-title">Twee rondes om<br />de roeibaan</h2>
            <p className="sec-sub">
              Het tijdritparcours loopt rondom de Willem-Alexanderbaan bij Zevenhuizen — 5,2 km per
              ronde, vlak asfalt, ideaal voor hoge snelheden.
            </p>
          </div>
          <div className="parcours-top">
            <div className="parcours-photo">
              <img src="/images/IMG_1435-d8c82ca6.jpg" alt="Willem-Alexanderbaan Zevenhuizen" />
              <div className="cap">Willem-Alexanderbaan · Zevenhuizen</div>
            </div>
            <div className="parcours-stats">
              {PARCOURS_STATS.map((s) => (
                <div className="pstat" key={s.k}>
                  <div>
                    <div className="k">{s.k}</div>
                    <div className="d">{s.d}</div>
                  </div>
                  <div className="v">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="strava">
            <div className="strava-head">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="6" fill="#FC4C02" />
                <path d="M11 21L14.5 14L18 21" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M7 21L14.5 7L22 21" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
              </svg>
              <div>
                <div className="t">Strava Route — NSK Tijdrijden 2026</div>
                <div className="s">Willem-Alexanderbaan · 5,2 km/ronde</div>
              </div>
              <a className="pill" href={STRAVA_URL} target="_blank" rel="noopener noreferrer">Bekijk op Strava ↗</a>
            </div>
            <a className="strava-cta" href={STRAVA_URL} target="_blank" rel="noopener noreferrer">
              <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" rx="16" fill="#FC4C02" />
                <path d="M24 50L32 32L40 50" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
                <path d="M16 50L32 14L48 50" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
              </svg>
              <div>
                <div className="big">Bekijk de route op Strava</div>
                <div className="small">NSK Tijdrijden 2026 · 5,2 km · Zevenhuizen</div>
              </div>
            </a>
            <div className="strava-foot">
              <div className="c"><div className="v">5,2 km</div><div className="l">Per ronde</div></div>
              <div className="c"><div className="v">10,4 km</div><div className="l">Totaal</div></div>
              <div className="c"><div className="v">10 m</div><div className="l">Hoogte</div></div>
              <div className="c"><div className="v">Asfalt</div><div className="l">Verharding</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* SPONSORS */}
      <section id="sponsors" className="sec-off">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow center">Word sponsor</span>
            <h2 className="sec-title">Sponsormogelijkheden</h2>
            <p className="sec-sub">
              Bereik vijfhonderd ambitieuze technische studenten uit Delft en Utrecht — en duizenden
              studenten uit heel Nederland tijdens het NSK.
            </p>
          </div>
          <div className="why-grid">
            <div className="why-card"><div className="n">500+</div><div className="l">Studenten WTOS &amp; Domrenner</div><div className="d">Hoogopgeleide technische studenten</div></div>
            <div className="why-card"><div className="n">1000+</div><div className="l">Studenten in heel NL</div><div className="d">Via partnerwielerverenigingen</div></div>
            <div className="why-card"><div className="n">130+</div><div className="l">Verwachte deelnemers</div><div className="d">Op basis van editie 2024</div></div>
          </div>
          <div className="pkg-grid">
            {PACKAGES.map((p) => (
              <div className="pkg" key={p.name}>
                <div className="stripe" style={p.stripe}></div>
                <div className="pkg-body">
                  <div className="tier">{p.tier}</div>
                  <div className="name">{p.name}</div>
                  <div className="price" style={{ color: p.priceColor }}>{p.price}</div>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}><span className="chk">✓</span>{f}</li>
                    ))}
                  </ul>
                  <a className="btn btn-primary" href={p.mail} style={{ background: p.btnBg }}>
                    Neem contact op
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="maatwerk">
            <div>
              <h3>Andere ideeën of maatwerk?</h3>
              <p>Neem contact op — we denken graag met u mee voor een samenwerking op maat.</p>
            </div>
            <a className="btn btn-primary" href={MAIL}>Contact opnemen</a>
          </div>
        </div>
      </section>

      {/* OVER ONS */}
      <section id="over-ons" className="sec-white">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Over ons</span>
            <h2 className="sec-title">WTOS Delft &amp;<br />Domrenner Utrecht</h2>
          </div>
          <div className="clubs">
            {CLUBS.map((club) => (
              <div className="club" key={club.name}>
                <div className="club-logo">
                  <img src={club.logo} alt={`${club.name} logo`} />
                </div>
                <h3 className="club-name">{club.name}</h3>
                <div className="club-tags">
                  <a href={club.site} target="_blank" rel="noopener noreferrer" style={club.siteStyle}>{club.siteLabel} ↗</a>
                  <a href={club.insta} target="_blank" rel="noopener noreferrer">{club.instaLabel}</a>
                </div>
                <p>{club.body}</p>
              </div>
            ))}
          </div>
          <div className="photo-strip">
            <div className="ps">
              <img src="/images/A6_05360.jpg" alt="WTOS & Domrenner groep" />
              <div className="ps-cap">WTOS Delft &amp; Domrenner Utrecht</div>
            </div>
            <div className="ps"><img src="/images/IMG_2546.jpg" alt="Podium NSK 2024" /></div>
            <div className="ps"><img src="/images/IMG_9757.jpg" alt="Deelnemer op het parcours" /></div>
          </div>
          <div className="context">
            <div className="label">Samen sterk</div>
            <p>
              Binnen Nederland werken we samen met wielerverenigingen uit nóg acht andere
              studentensteden, waar ruim duizend studenten bij zijn aangesloten. Een NSK is dé manier
              om studenten uit het hele land te bereiken. In 2024 organiseerden we al een succesvolle
              editie met meer dan 130 deelnemers — in 2026 gaan we dat overtreffen!
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sec-ink contact">
        <div className="wrap">
          <div className="sec-head center" style={{ marginBottom: 0 }}>
            <span className="eyebrow center">Contact</span>
            <h2 className="sec-title">Neem contact met ons op</h2>
          </div>
          <p className="contact-lead">
            Vragen over deelname, sponsoring of samenwerking? Stuur ons een mailtje — we horen graag
            van je!
          </p>
          <a className="contact-mail" href={MAIL}>nsktijdrijden@wtos.nl</a>
          <div className="contact-btn-wrap">
            <a className="btn btn-primary" href={MAIL}>Contacteer ons →</a>
          </div>
          <div className="people">
            {PEOPLE.map((p) => (
              <div className="person" key={p.name}>
                <div className="person-top">
                  <div className="avatar">{p.initials}</div>
                  <div>
                    <div className="nm">{p.name}</div>
                    <div className="rl">{p.role}</div>
                  </div>
                </div>
                <div className="person-links">
                  <a className="tel" href={`tel:${p.tel}`}>{p.telLabel}</a>
                  <a href="mailto:nsktijdrijden@wtos.nl">nsktijdrijden@wtos.nl</a>
                </div>
              </div>
            ))}
          </div>
          <div className="socials">
            {SOCIALS.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap foot-inner">
          <div className="foot-brand">
            <FlagMark />
            <span className="nm">NSK TIJDRIJDEN 2026</span>
          </div>
          <div className="foot-meta">
            Georganiseerd door WTOS Delft &amp; Domrenner Utrecht · Willem-Alexanderbaan, Zevenhuizen ·
            26 september 2026
          </div>
          <a className="foot-mail" href="mailto:nsktijdrijden@wtos.nl">nsktijdrijden@wtos.nl</a>
        </div>
      </footer>
    </>
  );
}
