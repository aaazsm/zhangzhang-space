import { motion } from 'framer-motion'
import { SOCIAL_LINKS } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 rounded-full bg-maru-gold/10 blur-3xl" />

      <div className="mx-auto max-w-layout px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl"
        >
          <div className="parchment-card p-8 md:p-12">
            <div className="flex flex-wrap justify-center gap-4">
              {SOCIAL_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="rounded-full border-2 border-dashed border-warm-brown/40 bg-parchment px-6 py-3 font-serif text-sm text-ink-green shadow-[2px_4px_0_rgba(139,107,77,0.15)] transition-colors hover:border-warm-brown hover:bg-warm-brown/10 md:text-base"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
