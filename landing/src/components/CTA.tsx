import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const BREW_CMD = 'brew install --cask andrd3v/tap/melatonin'

export default function CTA() {
  const [copied, setCopied] = useState(false)

  const copyCmd = useCallback(() => {
    navigator.clipboard.writeText(BREW_CMD)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  return (
    <section className="cta" id="download">
      <div className="cta-glow" />
      <motion.div
        className="cta-inner"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.h2 variants={reveal}>
          Let your Mac<br />rest easy.
        </motion.h2>
        <motion.p variants={reveal}>
          Download Melatonin and start saving battery tonight.
        </motion.p>
        <motion.a
          href="https://github.com/andrd3v/Melatonin/releases/latest/download/Melatonin.pkg"
          className="btn-primary"
          variants={reveal}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download for macOS
        </motion.a>
        <motion.div className="cta-brew" variants={reveal}>
          <p className="cta-brew-label">or install with Homebrew</p>
          <div className="cta-brew-box" onClick={copyCmd}>
            <code>{BREW_CMD}</code>
            <span className="cta-brew-copy">{copied ? 'Copied!' : 'Copy'}</span>
          </div>
        </motion.div>
        <motion.p className="cta-note" variants={reveal}>
          Free · macOS 13+
        </motion.p>
      </motion.div>
    </section>
  )
}
