import { useRef, useEffect, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(0, value, {
      duration: 1.6,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: v => setDisplay(Math.round(v)),
    })
    return ctrl.stop
  }, [inView, value])

  return <span ref={ref}>{display}{suffix}</span>
}

const reveal = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const facts = [
  { num: 73, suffix: '%', text: 'Overnight drain reduced. Hundreds of watt-hours saved per Mac, per year.' },
  { num: 2, suffix: '×', text: 'Battery longevity. Fewer cycles means fewer replacements and less e-waste.' },
  { num: 5, suffix: ' MB', text: 'Total memory footprint. Saves orders of magnitude more energy than it uses.' },
  { num: 24, suffix: '/7', text: 'Always-on protection. Every sleep session monitored and optimized automatically.' },
]

export default function Environment() {
  return (
    <section className="environment">
      <motion.div
        className="env-content"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.p className="env-overtitle" variants={reveal}>Our commitment</motion.p>
        <motion.h2 className="env-headline" variants={reveal}>
          Aligned with Apple's<br />2030 vision.
        </motion.h2>
        <motion.p className="env-body" variants={reveal}>
          Fewer charge cycles means less energy consumed, less lithium degraded, and a longer life for the hardware you already own.
        </motion.p>

        <motion.div
          className="env-facts"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {facts.map((f, i) => (
            <motion.div className="env-fact" key={i} variants={reveal}>
              <div className="env-fact-num">
                <Counter value={f.num} suffix={f.suffix} />
              </div>
              <div className="env-fact-text">{f.text}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
