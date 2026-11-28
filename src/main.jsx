import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  VantaBg, SplitText, BlurText, GradientText, ShinyText, Reveal, Magnet,
  SpotlightCard, TiltedCard, Marquee, CountUp, ClickSpark, Cursor, ScrollProgress,
} from './src/ui.jsx'

const EMAIL = 'hello@alephbuilds.com'

const services = [
  ['01', 'Custom design & motion', 'Hand-built layouts and smooth animation. No templates, no stock look.'],
  ['02', 'Multilingual sites', 'One site in several languages, structured so each version can rank in its own market.'],
  ['03', 'Compliance-ready', 'Cookie consent, privacy policy and terms drafted with legal awareness and ready for your own counsel to review.'],
  ['04', 'Lead capture & analytics', 'Enquiry forms and tracking set up so you can see which pages bring real enquiries.'],
]
const steps = [
  ['Discover', 'We define your buyers, your offer and what a good enquiry looks like.'],
  ['Design', 'Layout, typography and motion planned around your brand and your market.'],
  ['Build', 'Fast, responsive and accessible code, tested on real phones.'],
  ['Launch', 'Domain, hosting, analytics, SEO basics and handover.'],
]
const work = [
  ['Concept · B2B exporter', 'linear-gradient(135deg,#1a1233,#0b2a2a)'],
  ['Concept · Consultancy', 'linear-gradient(135deg,#2a1230,#12203a)'],
  ['Concept · Online store', 'linear-gradient(135deg,#0b2a22,#2a2410)'],
]

function App() {
  useEffect(() => {
    const lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <ClickSpark />
      <nav className="nav">
        <span className="logo">Alephbuilds</span>
        <a className="navlink" href={'mailto:' + EMAIL}>Contact</a>
      </nav>
      <header className="hero">
        <VantaBg />
        <div className="hero-in">
          <div className="badge"><ShinyText>Web studio · India to the world</ShinyText></div>
          <h1><SplitText text="Websites that win clients across borders." /></h1>
          <BlurText className="lead" text="Fast, multilingual, motion-rich websites for businesses that sell globally." />
          <div className="cta">
            <Magnet><a className="btn" href={'mailto:' + EMAIL}>Start a project</a></Magnet>
            <Magnet><a className="btn ghost" href="#services">See services</a></Magnet>
          </div>
        </div>
      </header>
      <Marquee items={['Strategy', 'Design', 'Motion', 'Multilingual', 'SEO', 'Performance', 'Compliance', 'Lead capture']} />
      <section className="sec" id="services">
        <Reveal><h2>What we <GradientText>build</GradientText></h2></Reveal>
        <div className="grid">
          {services.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <SpotlightCard>
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec">
        <div className="stats">
          <div className="stat"><b><CountUp to={90} suffix="+" /></b><span>Lighthouse score target</span></div>
          <div className="stat"><b><CountUp to={3} /></b><span>Languages per site</span></div>
          <div className="stat"><b><CountUp to={0} /></b><span>Templates used</span></div>
        </div>
      </section>
      <section className="sec">
        <Reveal><h2>How it <GradientText>works</GradientText></h2></Reveal>
        <div className="steps">
          {steps.map(([t, d], i) => (
            <div className="step" key={t} style={{ top: 90 + i * 18 }}>
              <span className="num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec">
        <Reveal><h2>Concept <GradientText>projects</GradientText></h2></Reveal>
        <BlurText className="lead" text="Demo designs that show our style. Real client work will appear here as it ships." />
        <div className="grid work">
          {work.map(([t, bg]) => (
            <TiltedCard key={t} style={{ background: bg }}>
              <h3>{t}</h3>
            </TiltedCard>
          ))}
        </div>
      </section>
      <section className="sec about">
        <Reveal><h2>About</h2></Reveal>
        <BlurText className="lead" text="Alephbuilds is founded by Abhishek Gupta, a law student building websites with attention to privacy, terms and cookie compliance from day one." />
      </section>
      <section className="sec contact">
        <Reveal><h2>Let's build <GradientText>yours.</GradientText></h2></Reveal>
        <Magnet><a className="btn big" href={'mailto:' + EMAIL}>{EMAIL}</a></Magnet>
      </section>
      <footer className="foot">© {new Date().getFullYear()} Alephbuilds</footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
