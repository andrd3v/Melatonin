import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface WordProps {
  text: string
  accent?: boolean
  range: [number, number]
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}

function Word({ text, accent, range, progress }: WordProps) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span
      className={`statement-word${accent ? ' statement-accent' : ''}`}
      style={{ opacity }}
    >
      {text}
    </motion.span>
  )
}

interface Segment { text: string; accent?: boolean }

const segments: Segment[] = [
  { text: 'Your MacBook loses up to' },
  { text: '15% battery', accent: true },
  { text: 'every night. To processes that serve no purpose.' },
]

export default function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.15'],
  })

  const words: { text: string; accent?: boolean }[] = []
  for (const seg of segments) {
    for (const w of seg.text.split(' ')) {
      words.push({ text: w, accent: seg.accent })
    }
  }

  return (
    <section className="statement" ref={ref} id="how">
      <p className="statement-text">
        {words.map((w, i) => {
          const start = i / words.length
          const end = start + 1 / words.length
          return (
            <Word
              key={i}
              text={w.text}
              accent={w.accent}
              range={[start, end]}
              progress={scrollYProgress}
            />
          )
        })}
      </p>
    </section>
  )
}
