import { ArrowDown, ArrowRight, Check, Droplets, HeartPulse, Leaf, MapPin, Menu, MessageCircle, PackageCheck, Sprout, X } from 'lucide-react'
import { useState } from 'react'

const activities = [
  { icon: Droplets, title: 'Avocado oil production', copy: 'Carefully produced, high quality oil that brings the goodness of avocado to your table.' },
  { icon: Sprout, title: 'Value addition', copy: 'Turning locally grown avocados into a product with lasting value for our community.' },
  { icon: PackageCheck, title: 'Packaging & distribution', copy: 'Thoughtfully packaged in handy 250 ml bottles and 1 litre containers.' },
  { icon: Leaf, title: 'Wellness products', copy: 'Promoting natural skincare and wellness, inspired by the avocado.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Gold High Oil home">
          <span className="brand-mark"><Droplets size={23} strokeWidth={2.2} /></span>
          <span className="brand-name">GOLD HIGH OIL<small>PURE NATURE, HEALTHY LIFE</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#business" onClick={closeMenu}>Business</a><a href="#vision" onClick={closeMenu}>Vision</a><a href="#mission" onClick={closeMenu}>Mission</a><a href="#problem" onClick={closeMenu}>Problem</a><a href="#solution" onClick={closeMenu}>Solution</a><a href="#objectives" onClick={closeMenu}>Objectives</a><a href="#project" onClick={closeMenu}>Project</a><a href="#products" onClick={closeMenu}>Our oil</a><a href="#activities" onClick={closeMenu}>Activities</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><span /> FROM THE HEART OF YUMBE, UGANDA</span>
            <h1>A little more<br />goodness in <em>every drop.</em></h1>
            <p>Locally produced avocado oil, made with care and rooted in the gifts of nature.</p>
            <div className="hero-actions"><a className="button button-dark" href="#products">Discover our oil <ArrowRight size={17} /></a><a className="text-link" href="#story">Get to know us <ArrowDown size={15} /></a></div>
            <div className="hero-note"><span className="note-icon"><Leaf size={18} /></span><span>Rooted in our community.<br /><b>Made with nature in mind.</b></span></div>
          </div>
          <div className="hero-art">
            <div className="hero-photo-wrap"><img src={`${import.meta.env.BASE_URL}gold-high-oil-poster.png`} alt="Gold High Oil avocado oil, made in Uganda" /></div>
            <div className="floating-note"><span className="drop-icon"><Droplets size={22} /></span><span><strong>Grown by nature</strong><small>Made locally in Yumbe</small></span></div>
            <span className="sun-stamp">PURE<br />&amp; LOCAL</span>
          </div>
          <div className="hero-bottom"><span>GOODNESS FROM AVOCADO</span><span className="bottom-line"/><span>01 — 04</span></div>
        </section>

        <section className="values" aria-label="Our values">
          <div className="value"><span><Leaf /></span><div><b>Nature inspired</b><small>Avocado at the heart of it</small></div></div>
          <div className="value"><span><HeartPulse /></span><div><b>Made with care</b><small>Quality in every bottle</small></div></div>
          <div className="value"><span><Sprout /></span><div><b>Locally rooted</b><small>From Yumbe, Uganda</small></div></div>
          <div className="value"><span><PackageCheck /></span><div><b>Ready to share</b><small>Two convenient sizes</small></div></div>
        </section>

        <section className="story section" id="business">
          <div className="story-image"><img src={`${import.meta.env.BASE_URL}gold-high-oil-poster.png`} alt="Fresh avocados and Gold High Oil products" /><span className="image-caption">A LOCAL PRODUCT, WITH A NATURAL ROOT</span></div>
          <div className="story-copy"><span className="eyebrow">BUSINESS DESCRIPTION</span><h2>Good things grow<br />when we <em>grow together.</em></h2><p>The Lokopio Community Avocado Oil Production Project is a community-based business that collects surplus avocados from farmers and transforms them into avocado oil for sale.</p><p>The project aims to create employment, support farmers and improve household incomes.</p><a className="text-link green-link" href="#activities">Explore the activities <ArrowRight size={16} /></a><span className="story-decoration"><Leaf size={74} /></span></div>
        </section>

        <section className="statement-section section" id="vision"><span className="eyebrow">OUR VISION</span><h2>A clear picture<br />of the <em>future.</em></h2><div className="statement-panel"><Sprout size={25} /><p>To become a leading community avocado value addition project in Yumbe District, creating employment, reducing agricultural waste and improving people's livelihoods through sustainable production.</p></div></section>

        <section className="statement-section mission-section section" id="mission"><span className="eyebrow">OUR MISSION</span><h2>What guides<br />our <em>work.</em></h2><div className="statement-panel"><Leaf size={25} /><p>To transform wasted and surplus avocados into quality avocado oil and other useful products, while providing employment opportunities, supporting local farmers and empowering young people and women through practical skills and entrepreneurship.</p></div></section>

        <section className="problem-section section" id="problem"><div><span className="eyebrow">THE CHALLENGE</span><h2>Good fruit<br />shouldn’t <em>go to waste.</em></h2><p>In Lokopio Village and surrounding areas, limited processing facilities and market opportunities mean large quantities of avocados are wasted. Unemployment among young people and women is also a challenge.</p></div><div className="problem-stat"><strong>100<span>+ kg</span></strong><p>Estimated amount of avocado going to waste each week in the project area.</p></div></section>

        <section className="solution-section section" id="solution"><div className="section-heading"><div><span className="eyebrow">THE PROPOSED SOLUTION</span><h2>Turn surplus<br />into <em>possibility.</em></h2></div><p>Small-scale avocado oil production can create a market for surplus fruit and practical opportunities in the community.</p></div><div className="solution-list"><article><span>01</span><b>Collect and process surplus avocados</b></article><article><span>02</span><b>Produce and sell quality avocado oil</b></article><article><span>03</span><b>Create employment opportunities</b></article><article><span>04</span><b>Support local farmers and train young people and women</b></article><article><span>05</span><b>Explore avocado soap and other useful products</b></article></div></section>

        <section className="purpose section" id="objectives">
          <div className="objectives-heading"><div><span className="eyebrow">THE ROAD AHEAD</span><h2>Our project <em>objectives.</em></h2></div></div>
          <div className="objectives-grid">
            <article className="objective"><span>01</span><div><h4>Reduce avocado waste</h4><p>Collect and process surplus fruit that might otherwise go to waste.</p></div></article>
            <article className="objective"><span>02</span><div><h4>Produce quality oil</h4><p>Establish small-scale avocado oil production in the community.</p></div></article>
            <article className="objective"><span>03</span><div><h4>Create employment</h4><p>Work toward at least seven employment opportunities.</p></div></article>
            <article className="objective"><span>04</span><div><h4>Support local farmers</h4><p>Buy suitable surplus avocados from farmers at fair prices.</p></div></article>
            <article className="objective"><span>05</span><div><h4>Empower youth and women</h4><p>Share practical production, business and entrepreneurship skills.</p></div></article>
            <article className="objective"><span>06</span><div><h4>Generate local income</h4><p>Sell quality avocado oil to customers and businesses.</p></div></article>
            <article className="objective"><span>07</span><div><h4>Grow into new products</h4><p>Explore avocado soap and compost as production expands.</p></div></article>
          </div>
        </section>

        <section className="project-section section" id="project"><div className="section-heading"><div><span className="eyebrow">PROJECT DETAILS</span><h2>Rooted in <em>Lokopio.</em></h2></div><p>A community project for local farmers, households and future entrepreneurs.</p></div><div className="project-detail-grid"><article><span>PROJECT NAME</span><b>Lokopio Community Avocado Oil Production Project</b></article><article><span>LOCATION</span><b>Lokopio Village, Yumbe District, Uganda</b></article><article><span>PROJECT LEADER</span><b>Project Founder and Coordinator</b></article><article><span>PROJECT FOCUS</span><b>Agricultural value addition, oil extraction, product development and job creation</b></article><article><span>MAIN PRODUCT</span><b>Pure avocado oil</b></article><article><span>FUTURE PRODUCTS</span><b>Avocado soap and organic compost from suitable processing waste</b></article></div><div className="beneficiaries"><h3>Who the project serves</h3><div><span>Local avocado farmers</span><span>Unemployed young people</span><span>Women in the community</span><span>Households in Lokopio and surrounding communities</span></div></div><div className="project-targets"><article><span>INITIAL EMPLOYMENT TARGET</span><strong>7 opportunities</strong></article><article><span>STARTING BUDGET</span><strong>Below UGX 1 million</strong></article><article><span>LONGER-TERM EXPANSION FUNDING TARGET</span><strong>UGX 15 million</strong></article></div></section>

        <section className="products section" id="products">
          <div className="section-heading"><div><span className="eyebrow">MEET OUR AVOCADO OIL</span><h2>Goodness, <em>bottled.</em></h2></div><p>Pure. Natural. Local.<br />Choose a size that suits you.</p></div>
          <div className="product-grid">
            <article className="product-card"><div className="product-image bottle"><span className="product-badge">EVERYDAY SIZE</span><img src={`${import.meta.env.BASE_URL}gold-high-oil-poster.png`} alt="Gold High Oil 250 ml bottle" /></div><div className="product-info"><div><h3>Avocado Oil</h3><p>Pure nature, in every drop.</p></div><span className="size">250 ml</span></div></article>
            <article className="product-card"><div className="product-image jug"><span className="product-badge">FAMILY SIZE</span><img src={`${import.meta.env.BASE_URL}gold-high-oil-poster.png`} alt="Gold High Oil 1 litre container" /></div><div className="product-info"><div><h3>Avocado Oil</h3><p>More goodness to share.</p></div><span className="size">1 litre</span></div></article>
            <aside className="product-aside"><span className="aside-leaf"><Leaf /></span><span className="eyebrow">FROM OUR HOME TO YOURS</span><h3>Healthy choices<br />start close to home.</h3><p>Produced in Lokopio Village with a belief in local talent and nature’s gifts.</p><a className="text-link green-link" href="#contact">Ask us about our oil <ArrowRight size={16} /></a><div className="aside-scribble">Pure nature,<br /><em>healthy life.</em></div></aside>
          </div>
        </section>

        <section className="activities section" id="activities">
          <div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>From fruit to <em>future.</em></h2></div><p>Adding value, creating opportunity,<br />and sharing what we grow.</p></div>
          <div className="activity-grid">{activities.map(({ icon: Icon, title, copy }, i) => <article className="activity-card" key={title}><span className="activity-number">0{i + 1}</span><span className="activity-icon"><Icon size={25} /></span><h3>{title}</h3><p>{copy}</p><span className="activity-arrow"><ArrowRight size={17} /></span></article>)}</div>
        </section>

        <section className="contact section" id="contact"><div className="contact-inner"><div><span className="eyebrow">LET’S CONNECT</span><h2>Let’s grow<br />something <em>good.</em></h2><p>Interested in our avocado oil or what we do? We’d love to hear from you.</p></div><div className="contact-details"><a href="https://wa.me/256793622255" target="_blank" rel="noreferrer" className="contact-item"><span className="contact-icon"><MessageCircle /></span><span><small>CHAT WITH US ON WHATSAPP</small><b>0793 622 255</b></span><ArrowRight className="contact-arrow" size={19} /></a><div className="contact-item location-item"><span className="contact-icon"><MapPin /></span><span><small>FIND US</small><b>Lokopio Village</b><small className="address">Yumbe District, Uganda</small></span></div></div></div><div className="contact-footer"><span>GOLD HIGH OIL</span><span>PURE NATURE, HEALTHY LIFE</span></div></section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Droplets size={20} /></span><span className="brand-name">GOLD HIGH OIL<small>PURE NATURE, HEALTHY LIFE</small></span></a><span>© {new Date().getFullYear()} Gold High Oil · Yumbe, Uganda</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </>
  )
}

export default App
