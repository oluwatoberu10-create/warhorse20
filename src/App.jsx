import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone, Mail, MapPin, ArrowUpRight, CheckCircle2,
  ShieldCheck, Award, Clock, Dumbbell, Trophy, Target,
  Star, Activity, Shield, Menu, X, Upload, ArrowRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Home',      href: '#home' },
  { label: 'Training',  href: '#features' },
  { label: 'Programs',  href: '#services' },
  { label: 'Process',   href: '#process' },
  { label: 'Contact',   href: '#contact' },
]

const SERVICES = [
  { icon: Dumbbell,  title: 'Boxing Classes',    text: 'Group sessions for all levels — footwork, combinations, and ring IQ built from the ground up.' },
  { icon: Trophy,    title: 'Personal Training', text: '1-on-1 coaching tailored to your goals, whether it\'s your first jab or a title fight.' },
  { icon: Target,    title: 'Sparring Sessions', text: 'Controlled partner work in a safe environment to sharpen timing, distance, and instincts.' },
  { icon: Star,      title: 'Kids Boxing',       text: 'Youth programs (ages 8–16) that build discipline, confidence, and fitness through the sweet science.' },
  { icon: Activity,  title: 'Conditioning',      text: 'Boxing-based cardio and strength circuits that forge fitness no treadmill can match.' },
  { icon: Shield,    title: 'Competition Prep',  text: 'Dedicated fight camp coaching for amateur and professional boxers ready to step in the ring.' },
]

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTs = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - startTs) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(Math.round(end * eased))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])

  return <span ref={ref} className="tabular-nums">{value}{suffix}</span>
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'} rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}>
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/40">
              <Dumbbell className="h-5 w-5 text-white" strokeWidth={2.2} />
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/60 transition" />
            </span>
            <span className={`font-display font-bold tracking-tight text-lg ${scrolled ? 'text-ink' : 'text-white'} transition-colors`}>
              WARHORSE
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}
                className={`text-sm font-medium tracking-tight lift-on-hover ${scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/80 hover:text-white'} transition-colors`}>
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
            Join Now <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button onClick={() => setOpen(true)} className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-deep/95 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 left-0 right-0 bg-surface border-b border-divider rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${open ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-bold text-xl text-ink">WARHORSE</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40">
              <X className="h-5 w-5 text-ink" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider hover:text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full">
            Join Now <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.12, ease: 'power3.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1622599518895-be813cc42628?auto=format&fit=crop&w=2400&q=80"
          alt="Boxer with gloves ready to fight"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/95 via-deep/60 to-primary/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent" />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-[18%] h-2 w-2 rounded-full bg-primary/70 animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[55%] right-[10%] h-1.5 w-1.5 rounded-full bg-accent/50 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[38%] right-[28%] h-1 w-1 rounded-full bg-white/40 animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[20%] right-[35%] h-1 w-1 rounded-full bg-primary/40 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col items-start justify-center">
        <div className="px-6 sm:px-10 lg:px-20 max-w-6xl pt-24">
          <p className="hero-meta font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6">
            Est. 2014 · Train Hard. Fight Smart.
          </p>
          <h1 className="font-display font-extrabold text-white leading-[0.92] tracking-tight">
            <span className="hero-line-1 block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl">
              Built for
            </span>
            <span className="hero-line-2 block font-serif italic font-medium text-primary text-6xl sm:text-8xl lg:text-9xl xl:text-[10rem] mt-1" style={{ lineHeight: '0.9' }}>
              Warriors.
            </span>
          </h1>

          <p className="hero-meta mt-8 max-w-lg text-white/70 text-base sm:text-lg leading-relaxed">
            Warhorse Boxing Gym — where champions are forged. Elite coaching, real sparring, and a community that pushes you past your limits.
            <span className="text-white"> No excuses. Just results.</span>
          </p>

          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-full shadow-2xl shadow-primary/40 text-base">
              Start Training <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="tel:+15551234567" className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-8 py-4 rounded-full text-base">
              <Phone className="h-4 w-4" /> (555) 123-4567
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/40">
        <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Training Program Shuffler
---------------------------------------------------------------- */
function ProgramShuffler() {
  const items = [
    { tag: 'Beginner', label: 'Foundation Boxing Course — 8 weeks', stat: 'All levels' },
    { tag: 'Advanced', label: 'Competition Fight Camp — 12 weeks', stat: 'Fighters only' },
    { tag: 'Kids',     label: 'Youth Champions Program — 10 weeks', stat: 'Ages 8–16' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => (
        <div key={item.tag}
          style={{
            transform: `translate(${i * 14}px, ${i * 14}px) scale(${1 - i * 0.05})`,
            zIndex: stack.length - i,
            opacity: 1 - i * 0.25,
            transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
          }}
          className="absolute inset-0 bg-background border border-divider rounded-3xl p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full">
              {item.tag}
            </span>
            <span className="font-mono text-xs text-muted">{item.stat}</span>
          </div>
          <div className="mt-4 font-display text-base font-semibold text-ink leading-tight">
            {item.label}
          </div>
          <div className="mt-3 flex items-center gap-1">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span key={idx} className="h-1 w-1 rounded-full"
                style={{ background: idx < 24 - i * 6 ? '#DC2626' : '#27272A' }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Boxing Impact Signature Animation
---------------------------------------------------------------- */
function BoxingImpactAnim() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(12)

  const statuses = [
    { text: 'Jab · Cross · Hook · Uppercut', label: 'Combo', tone: 'primary' },
    { text: 'Sparring round in progress', label: 'Live', tone: 'accent' },
    { text: 'Pad work session active', label: 'Training', tone: 'primary' },
    { text: 'Round complete · rest 60s', label: 'Rest', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (next === 0) setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const sparks = [
    { left: '15%', delay: '0.0s', dur: '2.4s', size: 14 },
    { left: '28%', delay: '1.1s', dur: '2.8s', size: 11 },
    { left: '42%', delay: '0.5s', dur: '2.6s', size: 16 },
    { left: '55%', delay: '1.7s', dur: '2.3s', size: 12 },
    { left: '68%', delay: '0.8s', dur: '2.9s', size: 15 },
    { left: '80%', delay: '1.9s', dur: '2.5s', size: 11 },
    { left: '90%', delay: '0.3s', dur: '2.7s', size: 13 },
  ]

  const rings = [
    { left: '25%', delay: '0.3s' },
    { left: '52%', delay: '1.1s' },
    { left: '78%', delay: '1.9s' },
  ]

  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-500' : status.tone === 'accent' ? 'text-accent' : 'text-primary'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-500' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary'

  return (
    <div className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #0f0508 70%, #080305 100%)' }}>

      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-accent/10 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Live Session</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">rounds</span>
        </div>
      </div>

      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="6" width="400" height="8" rx="4" fill="#DC2626" fillOpacity="0.20" />
        <rect x="0" y="7" width="400" height="2" fill="#B91C1C" fillOpacity="0.35" />
        <rect x="0" y="4" width="6" height="12" rx="1.5" fill="#B91C1C" fillOpacity="0.5" />
        <rect x="394" y="4" width="6" height="12" rx="1.5" fill="#B91C1C" fillOpacity="0.5" />
        {[60, 152, 248, 340].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="2" width="6" height="6" rx="1" fill="#D97706" fillOpacity="0.8" />
            <rect x={x - 4} y="13" width="8" height="3" rx="1" fill="#B91C1C" fillOpacity="0.6" />
          </g>
        ))}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {sparks.map((s, i) => (
          <svg key={i} className="absolute top-0"
            style={{
              left: s.left, width: `${s.size}px`, height: `${Math.round(s.size * 1.6)}px`,
              animation: `rain-fall ${s.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${s.delay} infinite`,
              filter: 'drop-shadow(0 1px 3px rgba(220,38,38,0.6))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 38">
            <defs>
              <linearGradient id={`spark-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="40%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
            </defs>
            <path d="M12 2 C 9 8, 4 16, 4 23 a 8 8 0 0 0 16 0 C 20 16, 15 8, 12 2 Z" fill={`url(#spark-${i})`} />
            <ellipse cx="9" cy="21" rx="2" ry="3" fill="white" fillOpacity="0.4" />
          </svg>
        ))}
      </div>

      <svg className="absolute bottom-9 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
        <path d="M 0,6 Q 12.5,2 25,6 T 50,6 T 75,6 T 100,6 T 125,6 T 150,6 T 175,6 T 200,6"
          fill="none" stroke="#DC2626" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>

      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {rings.map((r, i) => (
          <span key={i} className="absolute top-0 -translate-x-1/2 rounded-full border border-primary/50"
            style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }} />
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone !== 'emerald' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`}
            style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>{status.label}</span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.4); opacity: 0.9; }
          80%  { transform: translateX(-50%) scale(3.5); opacity: 0; }
          100% { transform: translateX(-50%) scale(3.5); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Class Booking Scheduler
---------------------------------------------------------------- */
function ClassScheduler() {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  const [step, setStep] = useState(0)
  const activeDay = 2
  const cursorRef = useRef(null)

  useEffect(() => {
    const sequence = [
      () => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = 'translate(108px, 28px)'
          cursorRef.current.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)'
        }
        setStep(1)
      },
      () => setStep(2),
      () => setStep(3),
      () => {
        if (cursorRef.current) cursorRef.current.style.transform = 'translate(0px, 0px)'
        setStep(0)
      },
    ]
    let i = 0
    const id = setInterval(() => { sequence[i % sequence.length](); i++ }, 1400)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-44 w-full rounded-3xl overflow-hidden border border-divider bg-background p-4 select-none">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Book a Class</span>
        <span className="font-mono text-[10px] text-primary">June 2026</span>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-3">
        {days.map((d, i) => (
          <div key={d} className="flex flex-col items-center gap-1">
            <span className="font-mono text-[8px] uppercase tracking-wider text-muted">{d}</span>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
              i === activeDay && step >= 2
                ? 'bg-primary text-white shadow-lg shadow-primary/40'
                : i === activeDay
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'text-ink/50'
            }`}>
              {16 + i}
            </div>
          </div>
        ))}
      </div>
      {step >= 3 ? (
        <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-2xl px-3 py-2" style={{ animation: 'rain-fadein 0.3s ease-out' }}>
          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
          <span className="font-mono text-[10px] text-primary">Wednesday 7:00 PM — Booked!</span>
        </div>
      ) : (
        <div className="text-center">
          <span className="font-mono text-[10px] text-muted">
            {step === 0 ? 'Select a day to book your session' : step === 1 ? 'Choosing Wednesday...' : 'Confirming booking...'}
          </span>
        </div>
      )}
      <div ref={cursorRef} className="absolute top-[52px] left-[12px] pointer-events-none" style={{ transform: 'translate(0px, 0px)', transition: 'transform 0.7s ease' }}>
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
          <path d="M1 1L1 17L5 13L7.5 19L9.5 18L7 12L12 12L1 1Z" fill="white" stroke="#DC2626" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features Section
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-32 bg-background grid-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Why Warhorse</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight max-w-2xl">
            Training built around <span className="font-serif italic font-medium text-primary">results</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1">Programs</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Structured Pathways</h3>
            <ProgramShuffler />
            <p className="mt-6 text-muted text-sm leading-relaxed">From first-timers to competition fighters — every athlete gets a clear, structured path to progress.</p>
            <ul className="mt-4 space-y-1">
              {['8-week beginner course', 'Fight camp for competitors', 'Youth programs (ages 8–16)'].map(s => (
                <li key={s} className="text-xs text-muted flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1">Live Training</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Real-Time Coaching</h3>
            <BoxingImpactAnim />
            <p className="mt-6 text-muted text-sm leading-relaxed">Every session is coached, not just supervised. Real feedback, real correction, real improvement.</p>
            <ul className="mt-4 space-y-1">
              {['Padwork with certified coaches', 'Controlled sparring', 'Video analysis available'].map(s => (
                <li key={s} className="text-xs text-muted flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1">Scheduling</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Book Anytime</h3>
            <ClassScheduler />
            <p className="mt-6 text-muted text-sm leading-relaxed">Classes 6 days a week, morning to evening. Flexible scheduling so training fits your life.</p>
            <ul className="mt-4 space-y-1">
              {['Morning & evening slots', 'Weekend open gym', 'Private session booking'].map(s => (
                <li key={s} className="text-xs text-muted flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pillar-item', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 bg-deep overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-accent/8 blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-divider">
          {[
            { label: 'Years Training Champions', end: 10, suffix: '+', desc: 'A decade building fighters at every level — from first-timers to amateur title holders.' },
            { label: 'Members Trained', end: 500, suffix: '+', desc: 'A growing community of dedicated athletes who show up, put in the work, and see real results.' },
            { label: 'Classes Per Week', end: 24, suffix: '', desc: 'Morning, afternoon, and evening slots six days a week — no excuses, no scheduling conflicts.' },
          ].map((p) => (
            <div key={p.label} className="pillar-item relative px-8 py-10 lg:py-0 text-center overflow-hidden">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-4">{p.label}</p>
              <div className="font-display text-7xl sm:text-8xl font-bold text-ink mb-4">
                <CountUp end={p.end} suffix={p.suffix} duration={2200} />
              </div>
              <p className="text-muted text-sm leading-relaxed max-w-xs mx-auto">{p.desc}</p>
              <div className="mt-6 h-px w-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: 'pillar-sweep 3s ease-in-out infinite' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — Sticky Stack
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.protocol-card')
    if (!cards) return
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: { trigger: card, start: 'top top+=100', end: '+=500', scrub: 1 },
            scale: 0.92, filter: 'blur(4px) saturate(0.6)', opacity: 0.45, ease: 'none',
          })
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01', eyebrow: 'Assessment', title: 'We evaluate where you are',
      body: 'Every new member starts with a skills assessment so we place you in the right program, match you with the right coach, and set goals that actually push you.',
      bullets: ['Fitness baseline test', 'Skills assessment', 'Goal-setting session with a coach'],
      img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
      imgAlt: 'Coach assessing athlete',
    },
    {
      num: '02', eyebrow: 'Training', title: 'You build — session by session',
      body: 'Consistent, progressive training under certified coaches. Technique first, power second. Every class compounds — you get better every single session.',
      bullets: ['Weekly progress tracking', 'Technique correction every session', 'Strength & conditioning integration'],
      img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
      imgAlt: 'Boxing training session',
    },
    {
      num: '03', eyebrow: 'Compete or Conquer', title: 'You step up when it counts',
      body: 'Whether your ring is a stage, a boardroom, or an actual fight — Warhorse prepares you to perform under pressure. That\'s the whole point.',
      bullets: ['Amateur competition pathways', 'Confidence built through controlled sparring', 'Life skills that transfer everywhere'],
      img: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80',
      imgAlt: 'Fighter in the ring',
    },
  ]

  return (
    <section id="process" className="relative bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">The Process</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight max-w-xl">
          Three steps to becoming <span className="font-serif italic font-medium text-primary">unstoppable</span>
        </h2>
      </div>
      <div ref={containerRef} style={{ minHeight: '300vh' }}>
        {steps.map((step) => (
          <div key={step.num} className="protocol-card sticky top-24 bg-surface border border-divider rounded-3xl mx-6 sm:mx-10 lg:mx-16 mb-6 overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-5 min-h-[420px]">
              <div className="lg:col-span-3 p-8 sm:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-5xl font-bold text-primary/20">{step.num}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{step.eyebrow}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-4 tracking-tight">{step.title}</h3>
                <p className="text-muted leading-relaxed mb-6">{step.body}</p>
                <ul className="space-y-2">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />{b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2 relative min-h-[220px] lg:min-h-0">
                <img src={step.img} alt={step.imgAlt} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent lg:block hidden" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="bg-deep text-white py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">What We Offer</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-xl">
            Every program. <span className="font-serif italic font-medium text-primary">One gym.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="svc-tile bg-deep p-8 sm:p-10 group hover:bg-white/[0.03] transition-colors cursor-default">
              <div className="mb-5 inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const cards = sectionRef.current?.querySelectorAll('.trust-card')
        cards?.forEach((card, i) => {
          setTimeout(() => {
            card.style.opacity = '1'
            card.style.transform = 'translateY(0)'
          }, i * 150)
        })
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 bg-background">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Why Trust Us</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            Proven credentials. <span className="font-serif italic font-medium text-primary">Real results.</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: 'Certified Coaches', sub: 'All coaches hold USA Boxing certifications and participate in ongoing skills development.' },
            { icon: Award, title: '10+ Years Operating', sub: 'One of the longest-running boxing gyms in the area — a track record no new gym can fake.' },
            { icon: Clock, title: '6 Days a Week', sub: 'Open Monday–Saturday with morning, afternoon, and evening sessions. Sunday open gym available.' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="trust-card bg-surface border border-divider rounded-2xl p-8 shadow-sm hover:-translate-y-1 transition-all duration-300"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>
              <div className="mb-5 inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-bold text-ink mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [files, setFiles] = useState([])
  const [dragOver, setDragOver] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const list = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')).slice(0, 5 - files.length)
    setFiles(prev => [...prev, ...list])
  }

  const removeFile = (i) => setFiles(prev => prev.filter((_, idx) => idx !== i))

  return (
    <section id="contact" className="py-32 bg-deep">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Get in Touch</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
              Ready to start <span className="font-serif italic font-medium text-primary">training?</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-10">Fill out the form and a coach will be in touch within 24 hours to set up your first session. No commitment required.</p>
            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Phone', val: '(555) 123-4567' },
                { icon: Mail, label: 'Email', val: 'info@warhorseboxing.com' },
                { icon: MapPin, label: 'Location', val: 'Your City, State · Mon–Sat 6am–10pm' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{label}</p>
                    <p className="text-white text-sm font-medium">{val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <div className="bg-surface border border-divider rounded-3xl p-12 text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink mb-3">Message received!</h3>
                <p className="text-muted">A Warhorse coach will reach out within 24 hours to schedule your first session.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="bg-surface border border-divider rounded-3xl p-8 sm:p-10 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Smith' },
                    { id: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
                  ].map(f => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-2">{f.label}</label>
                      <input id={f.id} type={f.type} placeholder={f.placeholder} required
                        className="w-full bg-background border border-divider rounded-xl px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition" />
                    </div>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { id: 'phone', label: 'Phone', type: 'tel', placeholder: '(555) 000-0000' },
                    { id: 'interest', label: 'Program Interest', type: 'text', placeholder: 'e.g. Beginner Classes' },
                  ].map(f => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-2">{f.label}</label>
                      <input id={f.id} type={f.type} placeholder={f.placeholder}
                        className="w-full bg-background border border-divider rounded-xl px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition" />
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="message" className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-2">Message</label>
                  <textarea id="message" rows={4} placeholder="Tell us about your goals..."
                    className="w-full bg-background border border-divider rounded-xl px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition resize-none" />
                </div>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={onDrop}
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${dragOver ? 'border-primary bg-primary/5' : 'border-divider hover:border-primary/40'}`}>
                  <Upload className="h-5 w-5 text-muted mx-auto mb-2" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Drop images here · optional</p>
                </div>
                {files.length > 0 && (
                  <ul className="space-y-2">
                    {files.map((f, i) => (
                      <li key={i} className="flex items-center justify-between text-xs text-muted bg-background border border-divider rounded-xl px-4 py-2">
                        <span className="truncate">{f.name}</span>
                        <button type="button" onClick={() => removeFile(i)} className="ml-3 text-primary hover:text-primary-light transition-colors">
                          <X className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <button type="submit" disabled={status === 'sending'}
                  className="magnetic-btn w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold shadow-xl shadow-primary/30 disabled:opacity-60 transition">
                  {status === 'sending' ? (
                    <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Sending...</>
                  ) : (
                    <>Send Message <ArrowUpRight className="h-4 w-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="bg-deep border-t border-divider text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
                <Dumbbell className="h-4 w-4 text-white" />
              </span>
              <span className="font-display font-bold text-xl">WARHORSE</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Train Hard. Fight Smart. Become Unstoppable.<br />
              Elite boxing coaching for every level since 2014.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative h-2 w-2 rounded-full bg-emerald-500">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-500">Gym Open</span>
            </div>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted mb-5">Programs</h4>
            <ul className="space-y-3">
              {SERVICES.map(({ title }) => (
                <li key={title}>
                  <a href="#services" className="text-white/55 hover:text-white text-sm transition-colors lift-on-hover">{title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted mb-5">Gym</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Coaches', 'The Process', 'Testimonials', 'Contact'].map(l => (
                <li key={l}><a href="#home" className="text-white/55 hover:text-white text-sm transition-colors lift-on-hover">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />(555) 123-4567</li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />info@warhorseboxing.com</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />Your City, State</li>
              <li className="flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />Mon–Sat 6am–10pm</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            © {new Date().getFullYear()} Warhorse Boxing Gym. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors">Privacy</Link>
            <Link to="/terms" className="font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
