import { ArrowRight, Droplets, Leaf, MapPin, Menu, MessageCircle, PackageCheck, Sprout, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navPages = [
  ['Home', 'index.html'], ['Business', 'business.html'], ['Vision', 'vision.html'],
  ['Mission', 'mission.html'], ['Problem', 'problem.html'], ['Solution', 'solution.html'],
  ['Objectives', 'objectives.html'], ['Project Description', 'project-description.html'],
  ['Our Oil', 'our-oil.html'], ['Activities', 'activities.html'],
] as const

const pages = {
  business: {
    title: 'Our Business', kicker: 'COMMUNITY AVOCADO VALUE ADDITION',
    intro: 'Gold High Oil is the product of the Lokopio Community Avocado Oil Production Project in Yumbe District, Uganda.',
    sections: [
      { heading: 'From local harvest to local product', text: 'The project collects suitable surplus avocados from nearby farmers and processes them into avocado oil. This gives fruit more value close to where it is grown and creates a product that can be sold to households and businesses.' },
      { heading: 'A community-led enterprise', text: 'The business is designed to connect farmers, local production and customers. Its growth plan starts at a small scale, builds practical production skills and expands as reliable supply and demand develop.' },
      { heading: 'Who takes part', text: 'Local avocado farmers can supply suitable fruit. Young people and women are among the people the project aims to involve in production, packaging, sales and business skills.' },
    ],
  },
  vision: {
    title: 'Our Vision', kicker: 'WHERE WE WANT TO GO',
    intro: 'To become a leading community avocado value addition project in Yumbe District.',
    sections: [
      { heading: 'A stronger local value chain', text: 'We see avocados grown in our area being used well, with less good fruit wasted and more value created in the community.' },
      { heading: 'Opportunity that grows locally', text: 'Our vision includes meaningful employment, practical skills and improved livelihoods for farmers, young people and women.' },
      { heading: 'Sustainable community production', text: 'We aim to grow carefully, make useful products from local resources and build a project that can serve Yumbe for the long term.' },
    ],
  },
  mission: {
    title: 'Our Mission', kicker: 'WHAT GUIDES OUR WORK',
    intro: 'We transform surplus avocados into quality oil and useful products while creating local opportunity.',
    sections: [
      { heading: 'Make good use of avocados', text: 'We work to collect and process fruit that might otherwise go unused, turning it into avocado oil for customers.' },
      { heading: 'Build skills through doing', text: 'Production, packaging and enterprise activities provide practical experience for young people and women.' },
      { heading: 'Work with farmers', text: 'We aim to build fair, dependable relationships with local growers and support the value of their harvest.' },
    ],
  },
  problem: {
    title: 'The Problem', kicker: 'THE CHALLENGE IN LOKOPIO',
    intro: 'When processing and market options are limited, surplus avocados can spoil before they reach a buyer.',
    sections: [
      { heading: 'Perishable fruit, narrow market window', text: 'Avocados do not keep indefinitely after harvest. Without nearby processing or dependable buyers, farmers can lose part of a good harvest.' },
      { heading: 'Value leaves the community', text: 'Selling fresh fruit alone limits the ways local people can earn from the crop. Few processing opportunities also mean fewer entry points into production work.' },
      { heading: 'A need for local opportunity', text: 'Unemployment is a challenge for young people and women. The project responds by developing a small-scale enterprise that links fruit use with practical work.' },
    ],
  },
  solution: {
    title: 'Our Solution', kicker: 'TURN SURPLUS INTO POSSIBILITY',
    intro: 'A community-scale avocado oil operation can connect local harvests with processing, products and customers.',
    sections: [
      { heading: '1. Collect suitable fruit', text: 'Work with nearby growers to identify surplus avocados that can be processed.' },
      { heading: '2. Process and package locally', text: 'Use appropriate small-scale methods to make avocado oil and prepare it in practical container sizes.' },
      { heading: '3. Reach customers', text: 'Offer the oil to households and businesses, learn from customer feedback and strengthen local distribution.' },
      { heading: '4. Build skills and grow', text: 'Create hands-on roles in production and sales, then explore additional products such as avocado soap as capacity allows.' },
    ],
  },
  objectives: {
    title: 'Project Objectives', kicker: 'THE RESULTS WE ARE WORKING TOWARD',
    intro: 'The project’s objectives connect better use of local avocados with jobs, skills and income.',
    sections: [
      { heading: 'Reduce avoidable fruit waste', text: 'Collect and process suitable surplus avocados in Lokopio and surrounding communities.' },
      { heading: 'Produce and sell avocado oil', text: 'Establish small-scale production and develop a consistent, marketable local product.' },
      { heading: 'Create employment', text: 'Work toward an initial target of seven employment opportunities as the project becomes operational.' },
      { heading: 'Support farmers and build skills', text: 'Buy suitable fruit at fair prices and provide practical production and enterprise experience for young people and women.' },
      { heading: 'Develop the enterprise', text: 'Generate local income, grow customer reach and assess future products such as avocado soap and compost.' },
    ],
  },
  'project-description': {
    title: 'Project Description', kicker: 'LOKOPIO COMMUNITY AVOCADO OIL PROJECT',
    intro: 'A locally rooted value addition project based in Lokopio Village, Yumbe District, Uganda.',
    sections: [
      { heading: 'Project focus', text: 'The project will source suitable avocados from local farmers, produce avocado oil, package it for sale and develop routes to local customers.' },
      { heading: 'People and place', text: 'The project serves avocado farmers and households in Lokopio and nearby communities, with a focus on creating opportunities for young people and women.' },
      { heading: 'A phased start', text: 'The existing plan sets a starting budget below UGX 1 million and a longer-term expansion funding target of UGX 15 million. These are planning targets; expansion will depend on resources and demand.' },
      { heading: 'Early employment goal', text: 'The project aims to work toward seven employment opportunities as production and sales grow.' },
    ],
  },
  'our-oil': {
    title: 'Our Avocado Oil', kicker: 'MADE IN YUMBE, UGANDA',
    intro: 'Gold High Oil is locally produced avocado oil made from avocados grown in our community.',
    sections: [
      { heading: 'A local product', text: 'The oil adds value to avocados by turning local fruit into a convenient product for homes and businesses.' },
      { heading: 'Available pack sizes', text: 'The project plan features 250 ml bottles for everyday use and 1 litre containers for families and other regular users.' },
      { heading: 'Ask about availability', text: 'Contact the Gold High Oil team for current product availability, packaging and ordering information.' },
    ],
  },
  activities: {
    title: 'Our Activities', kicker: 'HOW THE PROJECT WORKS',
    intro: 'Each activity helps move the project from a local harvest to a useful product and stronger community enterprise.',
    sections: [
      { heading: 'Avocado collection', text: 'Coordinate with farmers and gather suitable surplus fruit for processing.' },
      { heading: 'Oil production', text: 'Process avocados into oil with careful attention to handling, production and product quality.' },
      { heading: 'Packaging and distribution', text: 'Prepare oil in planned 250 ml and 1 litre sizes and connect products with customers.' },
      { heading: 'Skills and enterprise development', text: 'Build practical experience in production, product development, marketing and small business.' },
      { heading: 'Future product exploration', text: 'Assess options such as avocado soap and compost as the project gains capacity.' },
    ],
  },
} as const

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const file = window.location.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/, '') ?? 'index'
  const pageKey = file === 'index' ? 'home' : file
  const page = pages[pageKey as keyof typeof pages]
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    document.title = `${page?.title ?? 'Home'} | Gold High Oil`
  }, [page])

  return <>
    <header className="site-header">
      <a className="brand" href={`${import.meta.env.BASE_URL}index.html`} onClick={closeMenu} aria-label="Gold High Oil home">
        <span className="brand-mark"><Droplets size={23} strokeWidth={2.2} /></span>
        <span className="brand-name">GOLD HIGH OIL<small>HEALTH CHOICE FOR BETTER TOMORROW</small></span>
      </a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {navPages.map(([label, path]) => <a key={path} href={`${import.meta.env.BASE_URL}${path}`} onClick={closeMenu}>{label}</a>)}
      </nav>
    </header>
    {page ? <main className="separate-page">
      <div className="page-banner"><span className="eyebrow">{page.kicker}</span><h1>{page.title}</h1><p>{page.intro}</p></div>
      <div className="page-sections">{page.sections.map((section, index) => <article className="page-card" key={section.heading}><span className="page-card-number">{String(index + 1).padStart(2, '0')}</span><div><h2>{section.heading}</h2><p>{section.text}</p></div></article>)}</div>
      <div className="page-contact"><span><Leaf size={22} /> Rooted in Lokopio Village, Yumbe District, Uganda</span><a href="https://wa.me/256793622255" target="_blank" rel="noreferrer">Contact us <ArrowRight size={16} /></a></div>
    </main> : <main className="home-page">
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow"><span /> FROM THE HEART OF YUMBE, UGANDA</span><h1>HEALTH CHOICE FOR<br />BETTER TOMORROW</h1><p>Locally produced avocado oil from Lokopio Village, where community-grown fruit becomes a product made with care.</p><div className="hero-actions"><a className="button button-dark" href={`${import.meta.env.BASE_URL}our-oil.html`}>Discover our oil <ArrowRight size={17} /></a><a className="text-link" href={`${import.meta.env.BASE_URL}business.html`}>About our business <ArrowRight size={15} /></a></div><div className="hero-note"><span className="note-icon"><Leaf size={18} /></span><span>Local avocados.<br /><b>Value created in Yumbe.</b></span></div></div>
        <div className="hero-art"><div className="hero-photo-wrap"><img src={`${import.meta.env.BASE_URL}gold-high-oil-poster.png`} alt="Gold High Oil avocado oil, made in Uganda" /></div><div className="floating-note"><span className="drop-icon"><Droplets size={22} /></span><span><strong>Grown by nature</strong><small>Made locally in Yumbe</small></span></div><span className="sun-stamp">PURE<br />&amp; LOCAL</span></div>
        <div className="hero-bottom"><span>GOLD HIGH OIL</span><span className="bottom-line"/><span>LOKOPIO · YUMBE</span></div>
      </section>
      <section className="home-highlights"><article><Sprout /><h2>Local value</h2><p>We work to make better use of avocados grown by farmers in our community.</p><a href={`${import.meta.env.BASE_URL}business.html`}>Our business <ArrowRight size={15} /></a></article><article><PackageCheck /><h2>A product from Yumbe</h2><p>Our focus is locally produced avocado oil, planned in convenient 250 ml and 1 litre sizes.</p><a href={`${import.meta.env.BASE_URL}our-oil.html`}>Our oil <ArrowRight size={15} /></a></article><article><MapPin /><h2>Rooted in Lokopio</h2><p>The project connects local farmers, practical production and opportunities for the community.</p><a href={`${import.meta.env.BASE_URL}project-description.html`}>Project details <ArrowRight size={15} /></a></article></section>
    </main>}
    <footer className="footer"><a className="brand footer-brand" href={`${import.meta.env.BASE_URL}index.html`}><span className="brand-mark"><Droplets size={20} /></span><span className="brand-name">GOLD HIGH OIL<small>HEALTH CHOICE FOR BETTER TOMORROW</small></span></a><span>© {new Date().getFullYear()} Gold High Oil · Yumbe, Uganda</span><a href="https://wa.me/256793622255" className="back-top"><MessageCircle size={14} /> WHATSAPP</a></footer>
  </>
}

export default App
