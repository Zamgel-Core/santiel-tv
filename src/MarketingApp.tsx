import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CirclePlay, Clapperboard, Film, Globe2, Headphones, Laptop, Menu, MessageCircle, Monitor, Radio, Smartphone, Tablet, Tv, X, Zap, ShieldCheck, CircleHelp, AlertCircle, Bug, Download, UserRound, LockKeyhole, ScrollText } from 'lucide-react';
import './styles/marketing.css';
import { getWhatsAppLink } from './lib/whatsapp';

type Lang = 'es' | 'en';
const cp = {
  es: {
    nav: ['Explora', 'Dispositivos', 'Planes', 'Soporte'],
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
    pricingTag: 'PLANES Y PROMOCIONES', pricingTitle: 'Elige el tiempo que necesitas.',
    pricingDesc: 'Elige un paquete y consulta las promociones vigentes antes de pagar.',
    plans: ['1 mes', '2 meses', '3 meses + meses de regalo'],
    periods: ['30 días de servicio', '2 meses de servicio', 'Consulta los meses extra incluidos'],
    perks: ['Asistencia para empezar', 'Consulta de compatibilidad', 'Activación previa confirmación del pago'],
    popular: 'PROMOCIÓN ESPECIAL', choose: 'Consultar por WhatsApp', mx: 'Precios de venta directa en USD. El ahorro anunciado se calcula sobre el precio anterior de cada paquete, sin contar los meses de regalo. Consulta los meses de regalo y la duración final antes de pagar. Si contrataste con un distribuidor, sus planes, promociones y precios pueden ser distintos; consulta directamente con él. Pregunta también por opciones en pesos mexicanos.',
    faqTitle: 'Lo que necesitas saber',
    faq: [
      ['¿Necesito una cuenta en esta página?', 'No. Esta página es informativa. Escríbenos para recibir orientación sobre las opciones de acceso.'],
      ['¿Cómo funciona la demo?', 'Envíanos un mensaje indicando tu dispositivo y consulta si hay una demostración disponible.'],
      ['¿Cómo funcionan los meses de regalo?', 'Al contratar el paquete de 3 meses por $35 USD en un solo pago, consulta la promoción disponible de meses adicionales de regalo. Te confirmaremos por escrito la duración completa y el precio antes del pago. La oferta no es acumulable con compras separadas.'],
      ['¿Qué sucede si tengo una duda o problema?', 'Contacta con nosotros por WhatsApp para recibir asistencia.'],
      ['¿El catálogo es siempre el mismo?', 'No. Las categorías, los contenidos y los horarios están sujetos a cambios y disponibilidad. Consulta las opciones disponibles y autorizadas para tu región.']
    ],
    cta: '¿Listo para explorar?', ctaDesc: 'Te explicamos cómo empezar, sin complicaciones.', contact: 'Hablar por WhatsApp', note: 'Santiel TV · Información y asistencia. No somos una plataforma de las marcas de terceros ni afirmamos afiliación con ellas.',
  },
  en: {
    nav: ['Explore', 'Devices', 'Plans', 'Support'],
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
    pricingTag: 'PLANS AND OFFERS', pricingTitle: 'Choose the time you need.',
    pricingDesc: 'Choose a package and ask about current offers before you pay.',
    plans: ['1 month', '2 months', '3 months + bonus months'],
    periods: ['30 days of service', '2 months of service', 'Ask about included bonus months'],
    perks: ['Help getting started', 'Compatibility guidance', 'Activation after payment confirmation'],
    popular: 'SPECIAL OFFER', choose: 'Ask on WhatsApp', mx: 'Direct-sale prices in USD. Savings are calculated against each package\'s previous price, excluding bonus months. Confirm the bonus months and total duration before payment. If you purchased through a distributor, their plans, promotions and prices may differ; contact your distributor. Ask about payment options in Mexican pesos.',
    faqTitle: 'What you need to know',
    faq: [
      ['Do I need an account on this website?', 'No. This is an informational website. Message us for help with access options.'],
      ['How does the demo work?', 'Message us with your device and ask whether a demonstration is available.'],
      ['How do the bonus months work?', 'When purchasing the 3-month package for $35 USD in one payment, ask about the current offer of additional bonus months. We will confirm the full duration and price in writing before payment. The offer cannot be combined with separate purchases.'],
      ['What if I have a question or problem?', 'Contact us on WhatsApp for assistance.'],
      ['Is the catalog always the same?', 'No. Categories, content and schedules are subject to change and availability. Ask about available and authorized options in your region.']
    ],
    cta: 'Ready to explore?', ctaDesc: 'We’ll show you how to get started, without complications.', contact: 'Chat on WhatsApp', note: 'Santiel TV · Information and support. No affiliation with third-party brands is claimed.',
  },
} as const;
const ending = {
  es: {
    aboutTitle: 'Sobre Santiel TV',
    about: 'Queremos que encontrar información sobre tu entretenimiento sea fácil. Te orientamos sobre las opciones disponibles, la compatibilidad de tus dispositivos y los planes que mejor se ajusten a lo que buscas.',
    values: [['Simplicidad','Una experiencia fácil de entender.'],['Atención personal','Te orientamos paso a paso.'],['Planes claros','Elige según tus necesidades.'],['Contenido variado','Explora categorías por idioma y país.']],
    supportTitle: 'Soporte y ayuda',
    supportDesc: '¿Necesitas asistencia? Selecciona el motivo de tu consulta y envíanos un mensaje por WhatsApp.',
    support: ['Problemas con la app','Problemas con la cuenta','Error al acceder','Reportar un problema','Soporte general','Problemas con las descargas'],
    via: 'Contactar por WhatsApp', legalTitle: 'Información legal',
    privacy: 'Política de privacidad', terms: 'Términos y condiciones de uso',
    privacyEntries: [
      ['Información que compartes','Esta página es informativa y no pide que abras una cuenta, introduzcas contraseñas ni pagues en ella. Si escribes por WhatsApp, recibiremos el teléfono y los datos que voluntariamente compartas para responder tu consulta.'],
      ['Uso de la información','Utilizamos la información que nos proporcionas para atender tus consultas, coordinar solicitudes de servicio y proporcionar soporte. Evita enviar contraseñas, datos de tarjetas o documentos sensibles mediante el chat.'],
      ['Servicios externos','El proveedor de alojamiento puede procesar datos técnicos necesarios para operar y proteger el sitio. Cuando abras WhatsApp u otro servicio externo, se aplicarán sus propias políticas de privacidad.'],
      ['Consultas sobre privacidad','Si deseas consultar, corregir o solicitar la eliminación de información que nos hayas compartido, ponte en contacto con Santiel TV por WhatsApp. Atenderemos tu solicitud conforme a las obligaciones aplicables.']
    ],
    termsEntries: [
      ['Información y disponibilidad','La página describe categorías y opciones de servicio. La programación, el catálogo y la compatibilidad pueden variar por región, dispositivo y disponibilidad. No garantizamos que todos los canales o títulos estén siempre disponibles.'],
      ['Precios, promociones y pagos','Las ofertas indicadas corresponden a la venta directa por Santiel TV. Cada distribuidor independiente puede fijar sus propios precios. Antes de contratar, confirma el vendedor, el importe final, la duración completa, los meses de regalo y cualquier condición. No se procesa ningún cobro en esta página.'],
      ['Uso responsable','El usuario debe utilizar los servicios y dispositivos conforme a las leyes aplicables y acceder únicamente a contenido cuya distribución y acceso estén autorizados. No se permite la reproducción, redistribución, venta no autorizada ni el uso abusivo de las plataformas o sus contenidos.'],
      ['Compatibilidad y responsabilidad','El funcionamiento depende, entre otros factores, del dispositivo, la conexión a internet y los servicios de terceros. Santiel TV ofrece orientación y soporte dentro de sus posibilidades. No responde por usos ilícitos realizados por terceros ni por problemas ajenos a su control en la medida permitida por la ley. Nada en estos términos excluye responsabilidades obligatorias o derechos del consumidor.'],
      ['Consultas y reclamaciones','Para cuestiones de soporte, renovación, cancelación o reclamaciones, comunícate con el vendedor que contrataste. Si tu compra fue directa, utiliza nuestro contacto de WhatsApp.']
    ],
    made: 'Diseñado y desarrollado por', studioLine: 'Soluciones digitales · Desarrollo web · Identidad de marca', studioCta: 'Conoce Zamgel Core', 
  },
  en: {
    aboutTitle: 'About Santiel TV',
    about: 'We want finding information about your entertainment to be easy. We can guide you through available options, device compatibility and plans that fit what you are looking for.',
    values: [['Simplicity','An easy-to-understand experience.'],['Personal support','Step-by-step guidance.'],['Clear plans','Choose according to your needs.'],['Varied content','Explore by language and country.']],
    supportTitle: 'Support and help',
    supportDesc: 'Need assistance? Select the reason for your inquiry and send us a message on WhatsApp.',
    support: ['App issues','Account issues','Access error','Report an issue','General support','Download issues'],
    via: 'Contact on WhatsApp', legalTitle: 'Legal information',
    privacy: 'Privacy policy', terms: 'Terms and conditions of use',
    privacyEntries: [
      ['Information you share','This informational website does not ask you to create an account, enter passwords or make payments on it. If you contact us on WhatsApp, we receive the phone number and details you voluntarily provide to answer your inquiry.'],
      ['How we use information','We use information you provide to respond to inquiries, coordinate service requests and provide support. Avoid sending passwords, payment card details or sensitive documents through chat.'],
      ['External services','The hosting provider may process technical data necessary to operate and protect the site. When opening WhatsApp or another external service, its own privacy policies apply.'],
      ['Privacy inquiries','To ask about, correct or request deletion of information you shared with us, contact Santiel TV on WhatsApp. We will handle requests in accordance with applicable obligations.']
    ],
    termsEntries: [
      ['Information and availability','This page describes service categories and options. Programming, catalog and compatibility may vary by region, device and availability. Not all channels or titles are guaranteed to be available at all times.'],
      ['Prices, offers and payments','Listed offers apply to direct sales by Santiel TV. Independent distributors may set their own pricing. Before purchasing, confirm the seller, final amount, total duration, bonus months and any conditions. This website does not process payments.'],
      ['Responsible use','Users must use services and devices in accordance with applicable laws and access only content for which distribution and access are authorized. Unauthorized copying, redistribution, resale or abusive use of platforms or their content is prohibited.'],
      ['Compatibility and responsibility','Functionality depends on factors including device, internet connection and third-party services. Santiel TV provides guidance and support within its capabilities. It is not responsible for unlawful use by third parties or matters beyond its control to the extent permitted by law. Nothing here excludes mandatory liabilities or consumer rights.'],
      ['Inquiries and complaints','For support, renewals, cancellations or complaints, contact the seller from whom you purchased. If you purchased directly, use our WhatsApp contact.']
    ],
    made: 'Designed and developed by', studioLine: 'Digital solutions · Web development · Brand identity', studioCta: 'Explore Zamgel Core',
  }
} as const;
const supportIcons = [Smartphone, UserRound, AlertCircle, Bug, CircleHelp, Download];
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
  const e=ending[lang];
  const demo = getWhatsAppLink(lang==='es'?'Hola, quiero información sobre una demo de Santiel TV. Mi dispositivo es: ':'Hi, I would like information about a Santiel TV demo. My device is: ');
  const contact = getWhatsAppLink(lang==='es'?'Hola, quiero información de Santiel TV.':'Hi, I would like information about Santiel TV.');
  const anchors = ['#explora','#dispositivos','#planes','#soporte'];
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
        <div className="platform-catalog"><div className="platform-catalog-header"><div className="round-icon"><Film size={26} aria-hidden="true"/></div><div><span className="platform-kicker">{lang==='es'?'PELÍCULAS Y SERIES':'MOVIES & SERIES'}</span><h3>{lang==='es'?'Explora por plataforma':'Explore by platform'}</h3><p>{lang==='es'?'El catálogo de la aplicación organiza películas y series con etiquetas de plataformas conocidas.':'The app organizes movies and series with labels for familiar platforms.'}</p></div></div><div className="platform-catalog-grid">{['Netflix','HBO Max','Disney+','Prime Video','Hulu','Paramount+','ViX','STARZ','Apple TV'].map((name,i)=><div className="platform-label" key={name}><span className="platform-index" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{name}</span><Film size={17} strokeWidth={1.4} aria-hidden="true"/></div>)}</div><div className="general-catalog"><div className="general-catalog-heading"><span className="general-catalog-icon"><CirclePlay size={22} aria-hidden="true"/></span><div><h4>{lang==='es'?'Y mucho más: cine y series de catálogo general':'And more: general movie and series catalog'}</h4><p>{lang==='es'?'También hay categorías de películas y series que no están asociadas a una plataforma específica. Explora por género, país e idioma.':'There are also movie and series categories that are not associated with a specific platform. Explore by genre, country, and language.'}</p></div></div><div className="general-catalog-types"><div><strong>{lang==='es'?'Películas':'Movies'}</strong><span>{lang==='es'?'Acción · Comedia · Terror · Animación · Ciencia ficción · Cine mexicano · Cine clásico y latinoamericano':'Action · Comedy · Horror · Animation · Sci-fi · Mexican cinema · Classic and Latin American cinema'}</span></div><div><strong>{lang==='es'?'Series':'Series'}</strong><span>{lang==='es'?'Anime · Doramas · Telenovelas · Documentales · Realities · Entretenimiento infantil':'Anime · K-dramas · Telenovelas · Documentaries · Reality shows · Children’s entertainment'}</span></div></div></div><p className="platform-note">{lang==='es'?'Los nombres identifican categorías del catálogo, no suscripciones, cuentas originales ni una asociación con esas marcas. Contenido sujeto a disponibilidad y a los derechos de acceso aplicables.':'Names identify catalog categories, not subscriptions, original accounts, or affiliation with those brands. Content is subject to availability and applicable access rights.'}</p></div>
      </section>

      <section id="dispositivos" className="devices-section"><div className="wrap section device-content"><div className="section-head"><span className="eyebrow">{lang==='es'?'COMPATIBILIDAD':'COMPATIBILITY'}</span><h2>{t.mobileTitle}</h2><p>{t.mobileDesc}</p></div><div className="device-grid">{t.devices.map((name,i)=>{const Icon=deviceIcons[i];return <div className="device" key={name}><Icon size={36} strokeWidth={1.5}/><span>{name}</span></div>})}</div><p className="fine">{t.deviceNote}</p><div className="steps"><h3>{t.stepsTitle}</h3><div className="steps-grid">{t.steps.map(([title,desc],i)=><div className="step" key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h4>{title}</h4><p>{desc}</p></div></div>)}</div></div></div></section>

      <section id="planes" className="wrap section pricing"><div className="section-head"><span className="eyebrow">{t.pricingTag}</span><h2>{t.pricingTitle}</h2><p>{t.pricingDesc}</p></div><div className="plan-grid">{[15,25,35].map((price,i)=><article key={price} className={'plan'+(i===2?' featured':'')}>{i===2&&<div className="badge">{t.popular}</div>}<h3>{t.plans[i]}</h3><div className="comparison"><span>{lang==='es'?'Antes:':'Previously:'}</span> <s>${[25,35,50][i]} USD</s></div><div className="price"><sup>$</sup>{price}<small> USD</small></div><p className="period">{t.periods[i]}</p><p className="plan-savings"><Check size={15} aria-hidden="true"/>{lang==='es'?'Ahorras':'Save'} ${[25,35,50][i]-price} USD{i===2?(lang==='es'?' + meses de regalo':' + bonus months'):''}</p><ul>{t.perks.map(p=><li key={p}><Check size={17}/>{p}</li>)}</ul><a className={i===2?'primary':'secondary'} href={planLinks[i]} target="_blank" rel="noopener noreferrer">{t.choose}<ArrowUpRight size={17}/></a></article>)}</div><div className="future-plans"><div className="future-plans-intro"><span className="future-label">{lang==='es'?'PRÓXIMAMENTE':'COMING SOON'}</span><h3>{lang==='es'?'Más tiempo para disfrutar':'More time to enjoy'}</h3><p>{lang==='es'?'Estamos preparando paquetes de 6 y 12 meses con meses extra de regalo.':'We are preparing 6- and 12-month packages with bonus months.'}</p></div><div className="future-plan-options" aria-label={lang==='es'?'Paquetes previstos':'Planned packages'}>{[6,12].map(months=><div key={months} className="future-term"><strong>{months}</strong><span>{lang==='es'?'meses':'months'}</span><small>{lang==='es'?'+ meses de regalo':'+ bonus months'}</small></div>)}</div><a className="secondary future-cta" href={getWhatsAppLink(lang==='es'?'Hola, quisiera consultar la disponibilidad de los próximos planes de 6 y 12 meses.':'Hello, I would like to ask about availability of the upcoming 6- and 12-month plans.')} target="_blank" rel="noopener noreferrer">{lang==='es'?'Consulta disponibilidad':'Ask about availability'}<ArrowUpRight size={16}/></a></div><p className="fine">{t.mx}</p></section>

      <section id="sobre" className="wrap section about-section"><div className="about-copy"><span className="eyebrow">SANTIEL TV</span><h2>{e.aboutTitle}</h2><p>{e.about}</p><div className="values-grid">{e.values.map(([title,desc])=><div key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div></div><div className="about-emblem"><div><ShieldCheck size={82} strokeWidth={1.65}/></div></div></section>

      <section id="preguntas" className="wrap section faq"><div className="section-head"><span className="eyebrow">FAQ</span><h2>{t.faqTitle}</h2></div><div className="questions">{t.faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={20}/></summary><p>{a}</p></details>)}</div></section>
      <section id="soporte" className="support-section"><div className="wrap section"><div className="section-head"><span className="eyebrow">{lang==='es'?'ESTAMOS PARA AYUDARTE':'WE ARE HERE TO HELP'}</span><h2>{e.supportTitle}</h2><p>{e.supportDesc}</p></div><div className="support-grid">{e.support.map((reason,i)=>{const Icon=supportIcons[i];const url=getWhatsAppLink(lang==='es'?'Hola, necesito soporte de Santiel TV: '+reason+'.':'Hello, I need Santiel TV support: '+reason+'.');return <a className="support-card" key={reason} href={url} target="_blank" rel="noopener noreferrer"><span className="support-icon"><Icon size={23}/></span><span><strong>{reason}</strong><small>{e.via}</small></span><ArrowUpRight size={17} className="support-arrow"/></a>})}</div></div></section>
      <section id="legal" className="wrap legal-section"><div className="section-head"><span className="eyebrow">{lang==='es'?'TRANSPARENCIA':'TRANSPARENCY'}</span><h2>{e.legalTitle}</h2></div><div className="legal-grid">{[[e.privacy,e.privacyEntries,LockKeyhole],[e.terms,e.termsEntries,ScrollText]].map(([title,entries,Icon]:any)=><details key={title} className="legal-details"><summary><Icon size={22}/>{title}<ChevronDown size={20}/></summary><div>{(entries as readonly (readonly [string,string])[]).map(([h,p])=><article key={h}><h3>{h}</h3><p>{p}</p></article>)}</div></details>)}</div></section>
      <section className="wrap final-cta"><div><Headphones size={28}/><h2>{t.cta}</h2><p>{t.ctaDesc}</p></div><a href={contact} className="primary" target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/>{t.contact}<ArrowRight size={17}/></a></section>
      <div className="wrap cinema-signature-stage"><a className="cinema-signature" data-signature-variant="cinema" href="https://www.zamgelcore.com/" target="_blank" rel="noopener noreferrer" aria-label={e.studioCta}><span className="cinema-brand"><img src="/branding/zamgel-core-logo.png" alt="" width="44" height="44" loading="lazy" decoding="async"/><span className="cinema-copy"><span>{e.made}</span><strong>Zamgel <b>Core</b></strong><small>{lang==='es'?'Producción digital':'Digital production'}</small></span></span><svg className="cinema-art" viewBox="0 0 160 90" fill="none" aria-hidden="true"><path className="cinema-beam" d="M90 53 153 21v59L90 60Z"/><path className="cinema-screen" d="M153 20v61M148 23h10M148 78h10"/><rect x="22" y="43" width="64" height="29" rx="4" className="cinema-camera"/><path d="M86 50h9v14h-9M49 72v7M49 79l-15 9m15-9 15 9" className="cinema-outline"/><g className="cinema-reel reel-a"><circle cx="38" cy="25" r="17"/><circle cx="38" cy="25" r="3"/><circle cx="38" cy="15" r="4"/><circle cx="48" cy="25" r="4"/><circle cx="38" cy="35" r="4"/><circle cx="28" cy="25" r="4"/></g><g className="cinema-reel reel-b"><circle cx="68" cy="19" r="15"/><circle cx="68" cy="19" r="2.5"/><circle cx="68" cy="10" r="3.4"/><circle cx="77" cy="19" r="3.4"/><circle cx="68" cy="28" r="3.4"/><circle cx="59" cy="19" r="3.4"/></g><path className="cinema-outline" d="M29 55h19m-19 6h12"/><circle cx="74" cy="57" r="3" className="cinema-lamp"/></svg><ArrowUpRight className="cinema-arrow" size={16} aria-hidden="true"/></a></div>
    </main><footer className="wrap footer"><img src="/logo.png" alt="Santiel TV"/><p>{t.note} © {new Date().getFullYear()} · <a href="#legal">{e.privacy} / {e.terms}</a></p><a href={contact} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14}/></a></footer>
    <a className="whatsapp-float" href={contact} target="_blank" rel="noopener noreferrer" aria-label={t.contact}><MessageCircle size={25}/></a>
  </div>
}
