import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

interface ScreenProps {
  src: string
  alt: string
  caption: string
  desc: string
  flip?: boolean
}

function Screen({ src, alt, caption, desc, flip }: ScreenProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <motion.div
      className={`showcase-screen${flip ? ' showcase-flip' : ''}`}
      ref={ref}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="showcase-text">
        <h3>{caption}</h3>
        <p>{desc}</p>
      </div>
      <motion.div className="showcase-img-wrap" style={{ y }}>
        <div className="showcase-img-inner">
          <img src={`${BASE}${src}`} alt={alt} />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Showcase() {
  return (
    <section className="showcase">
      <motion.div
        className="showcase-header"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.p className="showcase-overtitle" variants={reveal}>See it in action</motion.p>
        <motion.h2 className="showcase-headline" variants={reveal}>
          Everything you need.<br />Nothing you don't.
        </motion.h2>
      </motion.div>

      {/* Hero screenshot — perspective float */}
      <motion.div
        className="showcase-hero"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="showcase-hero-inner">
          <img src={`${BASE}screen-tonight.png`} alt="Tonight dashboard" />
        </div>
      </motion.div>

      {/* Side-by-side screens */}
      <Screen
        src="screen-history.png"
        alt="Sleep history"
        caption="Every night, tracked"
        desc="Drain rates, dark wakes, health scores. See exactly what happened while you slept and how it compares."
      />
      <Screen
        src="screen-interventions.png"
        alt="Interventions"
        caption="17 system-level fixes"
        desc="From WiFi and Bluetooth to Apple Intelligence and CoreDuet. Each one toggled independently, applied only when your Mac sleeps."
        flip
      />
      <Screen
        src="screen-apps.png"
        alt="App management"
        caption="Kill the sleep blockers"
        desc="See which apps hold power assertions and prevent sleep. Choose which ones to quit automatically when your Mac goes to sleep."
      />

      {/* Menu bar — floating card */}
      <motion.div
        className="showcase-menubar-section"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div className="showcase-menubar-text" variants={reveal}>
          <h3>Always one click away</h3>
          <p>Quick glance at last night's drain, active fixes, and battery status. Toggle protection on or off without opening the app.</p>
        </motion.div>
        <motion.div
          className="showcase-menubar-img"
          variants={reveal}
        >
          <div className="showcase-menubar-img-inner">
            <img src={`${BASE}screen-menubar.png`} alt="Menu bar popover" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
