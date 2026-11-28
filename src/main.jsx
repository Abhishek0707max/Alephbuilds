import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EMAIL = 'hello@alephbuilds.com' // replace with your real email

const kill = (tw) => {
  if (tw.scrollTrigger) tw.scrollTrigger.kill()
  tw.kill()
}

function VantaBg() {
  const ref = useRef(null)
  useEffect(() => {
    let fx
    try {
      if (window.VANTA && window.VANTA.NET) {
        fx = window.VANTA.NET({
          el: ref.current,
          mouseControls: true, touchControls: true, gyroControls: false,
          minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1,
          color: 0x8b6cff, backgroundColor: 0x07070b,
          points: 10, maxDistance: 22, spacing: 18,
        })
      }
    } catch (e) {
      console.warn(e)
    }
    return () => { if (fx) fx.destroy() }
  }, [])
  return <div ref={ref} className="vanta" />
}

function SplitText({ text, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const tw = gsap.from(ref.current.querySelectorAll('.ch'), {
      yPercent: 110, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.03, delay: 0.2,
    })
    return () => tw.kill()
  }, [])
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, wi) => (
        <span key={wi}>
          <span className="word" aria-hidden="true">
            {[...w].map((c, ci) => <span className="ch" key={ci}>{c}</span>)}
          </span>{' '}
        </span>
      ))}
    </span>
  )
}

function BlurText({ text, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const tw = gsap.fromTo(
      ref.current.querySelectorAll('.bw'),
      { opacity: 0, filter: 'blur(10px)', y: 20 },
      { opacity: 1, filter: 'blur(0px)', y: 0, stagger: 0.05, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' } }
    )
    return () => kill(tw)
  }, [])
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => <span className="bw" key={i}>{w}{' '}</span>)}
    </p>
  )
}

const GradientText = ({ children }) => <span className="gradient-text">{children}</span>
const ShinyText = ({ children }) => <span className="shiny">{children}</span>

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const tw = gsap.from(ref.current, {
      opacity: 0, y: 60, duration: 1, delay, ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
    })
    return () => kill(tw)
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

function Magnet({ children, strength = 0.35 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => { xTo(0); yTo(0) }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [strength])
  return <div ref={ref} className="magnet">{children}</div>
}

function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const set = (x, y) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', x - r.left + 'px')
    ref.current.style.setProperty('--my', y - r.top + 'px')
  }
  return (
    <div
      ref={ref}
      className={'spot hoverable ' + className}
      onMouseMove={(e) => set(e.clientX, e.clientY)}
      onTouchMove={(e) => set(e.touches[0].clientX, e.touches[0].clientY)}
    >
      {children}
    </div>
  )
}

function TiltedCard({ children, style }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(ref.current, { rotateY: px * 16, rotateX: -py * 16, duration: 0.4, transformPerspective: 800, ease: 'power2.out' })
  }
  const leave = () => gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' })
  return (
    <div ref={ref} className="tilt hoverable" style={style} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  )
}

function Marquee({ items }) {
  return (
    <div className="marquee">
      <div className="track">
        {[...items, ...items].map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </div>
    </div>
  )
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const obj = { v: 0 }
    const tw = gsap.to(obj, {
      v: to, duration: 2, ease: 'power2.out',
      onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(obj.v) + suffix },
      scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
    })
    return () => kill(tw)
  }, [to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

function ClickSpark() {
  useEffect(() => {
    const click = (e) => {
      for (let i = 0; i < 8; i++) {
        const d = document.createElement('div')
        d.className = 'spark'
        d.style.left = e.clientX + 'px'
        d.style.top = e.clientY + 'px'
        document.body.appendChild(d)
        const a = (Math.PI * 2 * i) / 8
        gsap.to(d, {
          x: Math.cos(a) * 40, y: Math.sin(a) * 40, opacity: 0, duration: 0.6, ease: 'power2.out',
          onComplete: () => d.remove(),
        })
      }
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [])
  return null
}

function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY) }
    const over = (e) => el.classList.toggle('big', !!e.target.closest('a,button,.hoverable'))
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])
  return <div ref={ref} className="cursor" />
}

function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const tw = gsap.to(ref.current, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
    return () => kill(tw)
  }, [])
  return <div ref={ref} className="progress" />
}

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
