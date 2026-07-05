import { motion } from 'framer-motion'
import { TIMELINE_EVENTS } from '../data/content'

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-56 w-56 rounded-full bg-maru-gold/10 blur-3xl" />

      <div className="mx-auto max-w-layout px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 font-serif text-sm tracking-[0.3em] text-warm-brown/70">
            — 关键经历 —
          </p>
          <h2 className="section-title">时间线</h2>
          <p className="mx-auto mt-4 max-w-lg font-serif text-base text-ink-green/70">
            从诞生到迷宫冒险，玛露西尔走过的重要节点
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-warm-brown/10 via-warm-brown/40 to-warm-brown/10 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-8">
            {TIMELINE_EVENTS.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden flex-1 md:block" />

                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                  <span className="h-3 w-3 rounded-full border-2 border-warm-brown bg-maru-gold shadow-[0_0_12px_rgba(212,168,83,0.5)]" />
                </div>

                <div className={`flex-1 pl-2 md:pl-0 ${index % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
                  <div className="parchment-card p-5 md:p-6">
                    <p className="mb-2 font-hand text-xl text-warm-brown">{item.year}</p>
                    <p className="font-serif text-base leading-relaxed text-ink-green/85">
                      {item.event}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
