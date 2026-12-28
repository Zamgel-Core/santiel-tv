import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CirclePlay, Clapperboard, Film, Globe2, Headphones, Laptop, Menu, MessageCircle, Monitor, Radio, Smartphone, Tablet, Tv, X, Zap } from 'lucide-react';
import './styles/marketing.css';
import { getWhatsAppLink } from './lib/whatsapp';

type Lang = 'es' | 'en';
const cp = {
  es: {
    nav: ['Explora', 'Dispositivos', 'Planes', 'Preguntas'],
    demo: 'Solicitar demo', planButton: 'Ver planes',
    eyebrow: 'UNA NUEVA FORMA DE DISFRUTAR',
    heroA: 'Tu entretenimiento.', heroB: 'A tu manera.',
    heroDesc: 'TV en vivo, películas, series y deportes. Descubre una experiencia sencilla, pensada para disfrutar desde tus dispositivos favoritos.',
    labels: ['Canales de TV', 'Películas', 'Series'], countNote: 'Cifras aproximadas del catálogo. Contenido sujeto a cambios y disponibilidad.',
    tag: 'EXPLORA SIN COMPLICACIONES', section: 'Todo empieza aquí.',
    sectionDesc: 'Escoge lo que más disfrutas. Encuentra contenido por región, género o idioma.',
    regionsTitle: 'TV que te conecta con casa', regionsDesc: 'Programación internacional con categorías para la comunidad hispana.',
    regionNames: ['Centroamérica', 'México y Caribe', 'Sudamérica', 'Más regiones'],
    cards: [
      ['TV en vivo', 'Noticias, entretenimiento y programación por país.'],
      ['Películas', 'Acción, comedia, animación, drama, clásicos y más.'],
      ['Series', 'Telenovelas, doramas, anime, documentales y entretenimiento.'],
      ['Deportes', 'Fútbol, béisbol, baloncesto, automovilismo y otros deportes.']
    ],
    mobileTitle: 'Una experiencia para tu pantalla.', mobileDesc: 'En casa o donde estés. Te orientamos para encontrar una opción compatible con tu dispositivo.',
    devices: ['Celulares', 'Smart TV', 'Tablets', 'Computadoras', 'Roku / Fire TV'],
    deviceNote: 'La compatibilidad depende del modelo y de la aplicación disponible para cada equipo.',
    stepsTitle: 'Empieza en 3 pasos',
    steps: [['Cuéntanos qué dispositivo tienes','Te orientamos sobre las opciones compatibles.'], ['Solicita tu demo','Conoce la experiencia antes de elegir un plan.'], ['Elige tu plan','Activación después de confirmar el pago.']],
    pricingTag: 'SIMPLE, CLARO Y SIN PUNTOS', pricingTitle: 'Elige el tiempo que necesitas.',
    pricingDesc: 'Pago por paquete, sin renovación automática ofrecida desde esta página.',
    plans: ['1 mes', '2 meses', '4 meses + 1 gratis'],
    periods: ['30 días de servicio', '2 meses de servicio', '5 meses en total'],
    perks: ['Asistencia para empezar', 'Consulta de compatibilidad', 'Activación previa confirmación del pago'],
    popular: 'MEJOR OFERTA', choose: 'Consultar por WhatsApp', mx: 'Precios en USD. Consulta las opciones de pago en pesos mexicanos.',
    faqTitle: 'Lo que necesitas saber',
    faq: [
      ['¿Necesito una cuenta en esta página?', 'No. Esta página es informativa. Escríbenos para recibir orientación sobre las opciones de acceso.'],
      ['¿Cómo funciona la demo?', 'Envíanos un mensaje indicando tu dispositivo y consulta si hay una demostración disponible.'],
      ['¿Cómo funciona el mes de regalo?', 'Al contratar el paquete completo de 4 meses por $35 USD, obtienes 1 mes adicional. Son 5 meses en total; no se acumulan puntos por compras separadas.'],
      ['¿Qué sucede si tengo una duda o problema?', 'Contacta con nosotros por WhatsApp para recibir asistencia.'],
      ['¿El catálogo es siempre el mismo?', 'No. Las categorías, los contenidos y los horarios están sujetos a cambios y disponibilidad. Consulta las opciones disponibles y autorizadas para tu región.']
    ],
    cta: '¿Listo para explorar?', ctaDesc: 'Te explicamos cómo empezar, sin complicaciones.', contact: 'Hablar por WhatsApp', note: 'Santiel TV · Información y asistencia. No somos una plataforma de las marcas de terceros ni afirmamos afiliación con ellas.',
  },
  en: {
    nav: ['Explore', 'Devices', 'Plans', 'Questions'],
    demo: 'Request a demo', planButton: 'See plans',
    eyebrow: 'A NEW WAY TO ENJOY',
    heroA: 'Your entertainment.', heroB: 'Your way.',
    heroDesc: 'Live TV, movies, series and sports. Discover a simple experience designed around your favorite devices.',
    labels: ['TV channels', 'Movies', 'Series'], countNote: 'Approximate catalog figures. Content is subject to change and availability.',
    tag: 'EXPLORE WITH EASE', section: 'It all starts here.',
    sectionDesc: 'Choose what you enjoy. Discover content by region, genre or language.',
    regionsTitle: 'TV that brings you closer to home', regionsDesc: 'International programming with categories for Spanish-speaking communities.',
    regionNames: ['Central America', 'Mexico & Caribbean', 'South America', 'More regions'],
    cards: [
      ['Live TV', 'News, entertainment and regional programming.'],
      ['Movies', 'Action, comedy, animation, drama, classics and more.'],
      ['Series', 'Telenovelas, K-dramas, anime, documentaries and entertainment.'],
      ['Sports', 'Soccer, baseball, basketball, motorsports and other sports.']
    ],
    mobileTitle: 'An experience for your screen.', mobileDesc: 'At home or on the go. We can help you find an option compatible with your device.',
    devices: ['Phones', 'Smart TV', 'Tablets', 'Computers', 'Roku / Fire TV'],
    deviceNote: 'Compatibility depends on your device model and the app available for it.',
    stepsTitle: 'Get started in 3 steps',
    steps: [['Tell us your device','We can guide you through compatible options.'], ['Request a demo','Explore the experience before choosing a plan.'], ['Choose a plan','Activation after payment confirmation.']],
    pricingTag: 'SIMPLE, CLEAR, NO POINTS', pricingTitle: 'Choose the time you need.',
    pricingDesc: 'Pay by package, with no automatic renewal offered through this page.',
    plans: ['1 month', '2 months', '4 months + 1 free'],
    periods: ['30 days of service', '2 months of service', '5 months total'],
    perks: ['Help getting started', 'Compatibility guidance', 'Activation after payment confirmation'],
    popular: 'BEST OFFER', choose: 'Ask on WhatsApp', mx: 'Prices in USD. Ask about payment options in Mexican pesos.',
    faqTitle: 'What you need to know',
    faq: [
      ['Do I need an account on this website?', 'No. This is an informational website. Message us for help with access options.'],
      ['How does the demo work?', 'Message us with your device and ask whether a demonstration is available.'],
      ['How does the free month work?', 'Purchase the full 4-month package for $35 USD and get one additional month. Five months total; separate purchases do not accumulate points.'],
      ['What if I have a question or problem?', 'Contact us on WhatsApp for assistance.'],
      ['Is the catalog always the same?', 'No. Categories, content and schedules are subject to change and availability. Ask about available and authorized options in your region.']
    ],
    cta: 'Ready to explore?', ctaDesc: 'We’ll show you how to get started, without complications.', contact: 'Chat on WhatsApp', note: 'Santiel TV · Information and support. No affiliation with third-party brands is claimed.',
  },
} as const;
const groups = [
  [['🇭🇳','Honduras'],['🇸🇻','El Salvador'],['🇬🇹','Guatemala'],['🇳🇮','Nicaragua'],['🇨🇷','Costa Rica'],['🇵🇦','Panamá']],
  [['🇲🇽','México'],['🇨🇺','Cuba'],['🇩🇴','Rep. Dominicana'],['🇵🇷','Puerto Rico']],
  [['🇨🇴','Colombia'],['🇦🇷','Argentina'],['🇨🇱','Chile'],['🇵🇪','Perú'],['🇪🇨','Ecuador'],['🇻🇪','Venezuela'],['🇧🇴','Bolivia'],['🇵🇾','Paraguay'],['🇺🇾','Uruguay'],['🇧🇷','Brasil']],
  [['🇺🇸','USA'],['🇪🇸','España'],['🇨🇦','Canadá'],['🇮🇹','Italia']]
];
const counts = ['2,500+', '15,000+', '4,000+'];
const icons = [Tv, Clapperboard, Film, Zap];
const deviceIcons = [Smartphone, Tv, Tablet, Laptop, Monitor];
export default function MarketingApp(){
  const [lang,setLang] = useState<Lang>('es');
  const [region,setRegion] = useState(0);
  const [menu,setMenu] = useState(false);
  const t=cp[lang];
  const demo = getWhatsAppLink(lang==='es'?'Hola, quiero información sobre una demo de Santiel TV. Mi dispositivo es: ':'Hi, I would like information about a Santiel TV demo. My device is: ');
  const contact = getWhatsAppLink(lang==='es'?'Hola, quiero información de Santiel TV.':'Hi, I would like information about Santiel TV.');
  const anchors = ['#explora','#dispositivos','#planes','#preguntas'];
  const planLinks = [15,25,35].map((price,i)=>getWhatsAppLink(lang==='es'?('Hola, me interesa '+t.plans[i]+' por $'+price+' USD.'):('Hi, I’m interested in '+t.plans[i]+' for $'+price+' USD.')));
  function changeLang(){const next=lang==='es'?'en':'es';setLang(next);document.documentElement.lang=next;}
  return <div className="stv">
    <header className="stv-nav">
      <div className="wrap nav-inner">
        <a href="#inicio" aria-label="Santiel TV"><img className="brand" src="/logo.png" alt="Santiel TV"/></a>
        <nav className={menu?'nav-links open':'nav-links'} aria-label={lang==='es'?'Navegación':'Navigation'}>{t.nav.map((s,i)=><a key={s} onClick={()=>setMenu(false)} href={anchors[i]}>{s}</a>)}</nav>
        <div className="nav-actions"><button className="language" type="button" onClick={changeLang} aria-label={lang==='es'?'Switch to English':'Cambiar a español'}><Globe2 size={16}/>{lang==='es'?'EN':'ES'}</button><a className="nav-demo" href={demo} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={15}/></a><button className="menu-toggle" type="button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
      </div>
    </header>
    <main id="inicio">
      <section className="hero"><div className="hero-shine"/><div className="wrap hero-grid">
        <div className="hero-copy"><div className="eyebrow"><span className="signal"/> {t.eyebrow}</div><h1>{t.heroA}<br/><span>{t.heroB}</span></h1><p>{t.heroDesc}</p><div className="actions"><a className="primary" href={demo} target="_blank" rel="noopener noreferrer"><CirclePlay size={20}/>{t.demo}<ArrowRight size={18}/></a><a className="secondary" href="#planes">{t.planButton}<ChevronDown size={18}/></a></div><div className="hero-sub"><Check size={16}/>{lang==='es'?'Información y soporte en español':'Information and support in Spanish'}<span>•</span>{lang==='es'?'Consulta sin compromiso':'Ask with no commitment'}</div></div>
        <div className="screen-scene" aria-label={lang==='es'?'Ilustración conceptual de la aplicación':'Conceptual illustration of the app'}><div className="screen"><div className="screen-head"><img src="/logo.png" alt="Santiel TV"/><span><span className="green-dot"/> {lang==='es'?'EXPLORAR':'EXPLORE'}</span></div><div className="screen-feature"><div><small>{lang==='es'?'TU PRÓXIMA HISTORIA':'YOUR NEXT STORY'}</small><b>{lang==='es'?'Más por descubrir.':'More to discover.'}</b><span>{lang==='es'?'Elige tu aventura':'Choose your adventure'}</span></div><div className="screen-orbit"/><CirclePlay size={45}/></div><div className="screen-row">{t.cards.slice(0,4).map(([title],i)=>{const Icon=icons[i];return <div className={'screen-tile tile-'+i} key={title}><Icon size={25}/><span>{title}</span></div>})}</div></div><div className="stand"/><div className="mobile-mock"><div className="notch"/><img src="/icon.png" alt=""/>{t.cards.slice(0,3).map(([title],i)=>{const Icon=icons[i];return <div key={title}><Icon size={18}/><span>{title}</span></div>})}<small>{lang==='es'?'En tu pantalla':'On your screen'}</small></div><div className="float-label"><Radio size={15}/>{lang==='es'?'DISEÑO ILUSTRATIVO':'ILLUSTRATIVE DESIGN'}</div></div>
      </div><div className="wrap stats"><div className="stat-grid">{counts.map((x,i)=><div className="stat" key={x}><strong>{x}</strong><span>{t.labels[i]}</span></div>)}</div><p>{t.countNote}</p></div></section>

      <section id="explora" className="wrap section"><div className="section-head"><span className="eyebrow">{t.tag}</span><h2>{t.section}</h2><p>{t.sectionDesc}</p></div>
        <div className="region-box"><div className="region-intro"><div className="round-icon"><Globe2 size={26}/></div><div><h3>{t.regionsTitle}</h3><p>{t.regionsDesc}</p></div></div><div className="region-tabs" role="group" aria-label="Regiones">{t.regionNames.map((name,i)=><button key={name} type="button" aria-pressed={region===i} onClick={()=>setRegion(i)} className={region===i?'selected':''}>{name}</button>)}</div><div className="flags" aria-live="polite">{groups[region].map(([flag,country])=><div className="flag" key={country}><span className="flag-emoji" aria-hidden="true">{flag}</span><span>{country}</span></div>)}</div><small>{lang==='es'?'Categorías registradas en la aplicación. Sujeto a disponibilidad.':'Categories listed in the app. Subject to availability.'}</small></div>
        <div className="category-grid">{t.cards.map(([title,desc],i)=>{const Icon=icons[i];return <article className={'category cat-'+i} key={title}><div className="category-art"><span className="art-number">0{i+1}</span><Icon size={74} strokeWidth={1.1}/></div><div><h3>{title}</h3><p>{desc}</p></div></article>})}</div>
      </section>

      <section id="dispositivos" className="devices-section"><div className="wrap section device-content"><div className="section-head"><span className="eyebrow">{lang==='es'?'COMPATIBILIDAD':'COMPATIBILITY'}</span><h2>{t.mobileTitle}</h2><p>{t.mobileDesc}</p></div><div className="device-grid">{t.devices.map((name,i)=>{const Icon=deviceIcons[i];return <div className="device" key={name}><Icon size={36} strokeWidth={1.5}/><span>{name}</span></div>})}</div><p className="fine">{t.deviceNote}</p><div className="steps"><h3>{t.stepsTitle}</h3><div className="steps-grid">{t.steps.map(([title,desc],i)=><div className="step" key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h4>{title}</h4><p>{desc}</p></div></div>)}</div></div></div></section>

      <section id="planes" className="wrap section pricing"><div className="section-head"><span className="eyebrow">{t.pricingTag}</span><h2>{t.pricingTitle}</h2><p>{t.pricingDesc}</p></div><div className="plan-grid">{[15,25,35].map((price,i)=><article key={price} className={'plan'+(i===2?' featured':'')}>{i===2&&<div className="badge">{t.popular}</div>}<h3>{t.plans[i]}</h3><div className="price"><sup>$</sup>{price}<small> USD</small></div><p className="period">{t.periods[i]}</p><ul>{t.perks.map(p=><li key={p}><Check size={17}/>{p}</li>)}</ul><a className={i===2?'primary':'secondary'} href={planLinks[i]} target="_blank" rel="noopener noreferrer">{t.choose}<ArrowUpRight size={17}/></a></article>)}</div><p className="fine">{t.mx}</p></section>

      <section id="preguntas" className="wrap section faq"><div className="section-head"><span className="eyebrow">FAQ</span><h2>{t.faqTitle}</h2></div><div className="questions">{t.faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={20}/></summary><p>{a}</p></details>)}</div></section>
      <section className="wrap final-cta"><div><Headphones size={28}/><h2>{t.cta}</h2><p>{t.ctaDesc}</p></div><a href={contact} className="primary" target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/>{t.contact}<ArrowRight size={17}/></a></section>
    </main><footer className="wrap footer"><img src="/logo.png" alt="Santiel TV"/><p>{t.note} © {new Date().getFullYear()}</p><a href={contact} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14}/></a></footer>
    <a className="whatsapp-float" href={contact} target="_blank" rel="noopener noreferrer" aria-label={t.contact}><MessageCircle size={25}/></a>
  </div>
}
