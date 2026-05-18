import { useRef, useMemo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

function Stars() {
  const stars = useMemo(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      dur: 2 + Math.random() * 4,
      lo: 0.05 + Math.random() * 0.15,
      hi: 0.3 + Math.random() * 0.5,
      delay: -Math.random() * 6,
    })), [])

  return (
    <div className="hero-stars">
      {stars.map(s => (
        <div
          key={s.id}
          className="hero-star"
          style={{
            width: s.size, height: s.size,
            top: `${s.y}%`, left: `${s.x}%`,
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`,
            opacity: s.lo,
          }}
        />
      ))}
      <style>{`@keyframes twinkle { to { opacity: var(--hi, .5); } }`}</style>
      {stars.map(s => (
        <style key={`s${s.id}`}>{
          `.hero-star:nth-child(${s.id + 1}) { --hi: ${s.hi}; }`
        }</style>
      ))}
    </div>
  )
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const iconY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const iconScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.82])
  const iconOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 60])

  return (
    <section className="hero" ref={ref}>
      <Stars />

      <motion.div
        className="hero-icon-wrap"
        style={{ y: iconY, scale: iconScale, opacity: iconOpacity }}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="hero-icon-glow" />
        <img
          className="hero-icon-img"
          src={`${BASE}icon.png`}
          alt="Melatonin"
          width={512}
          height={512}
        />
      </motion.div>

      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p className="hero-overtitle" variants={fadeUp}>
          Introducing Melatonin
        </motion.p>
        <motion.h1 variants={fadeUp}>
          Your Mac sleeps.<br />
          <span className="hero-gradient">The planet breathes.</span>
        </motion.h1>
        <motion.p className="hero-sub" variants={fadeUp}>
          Your Mac drains battery while it sleeps. Melatonin finds out why and fixes it automatically.
        </motion.p>
        <motion.div className="hero-cta" variants={fadeUp}>
          <a href="https://github.com/andrd3v/Melatonin/releases/latest/download/Melatonin.pkg" className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </a>
          <a href="#download" className="btn-ghost">Or install via Homebrew ›</a>
        </motion.div>
      </motion.div>
    </section>
  )
}
