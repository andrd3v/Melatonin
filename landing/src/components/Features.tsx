import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}

const features = [
  { title: 'Works at the system level', desc: 'Goes deeper than any App Store app can. Full access to what actually drains your battery overnight.' },
  { title: 'Always in your menu bar', desc: 'One click to see last night\'s drain, your battery health, and what Melatonin did while you slept.' },
  { title: 'Tracks every night', desc: 'See how your Mac sleeps over time. Drain trends, wake events, and a health score that actually means something.' },
  { title: 'Fixes dozens of problems', desc: 'Every known cause of battery drain during sleep, handled automatically the moment your Mac goes to sleep.' },
  { title: 'Secure updates', desc: 'Every update is cryptographically signed and verified before it touches your system. No exceptions.' },
  { title: 'Fully reversible', desc: 'Uninstall anytime and your Mac goes back to exactly how it was. Nothing left behind.' },
]

export default function Features() {
  return (
    <section className="features">
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <motion.div
          className="features-header"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.p className="features-overtitle" variants={reveal}>Why Melatonin</motion.p>
          <motion.h2 className="features-headline" variants={reveal}>
            Set it once.<br />Sleep every night.
          </motion.h2>
        </motion.div>

        <motion.div
          className="feat-list"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {features.map((f, i) => (
            <motion.div className="feat-item" key={i} variants={reveal}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
