import { motion } from 'framer-motion'
import { NAV_ITEMS } from '../data/content'

export default function Navbar({ scrolled }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-cream-white/70 backdrop-blur-md shadow-[0_8px_40px_rgba(161,136,127,0.06)]'
          : 'bg-gradient-to-b from-deep-brown/30 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-layout items-center justify-between px-6 py-5 md:px-10 lg:px-16">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`font-hand text-2xl transition-all duration-500 md:text-3xl ${
            scrolled ? 'text-warm-brown' : 'text-parchment candle-glow'
          }`}
        >
          玛露西尔&apos;s space
        </button>

        <ul className="flex items-center gap-5 md:gap-10">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className={`relative font-serif text-sm tracking-wider transition-all duration-500 after:absolute after:-bottom-2 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-soft-orange after:transition-all duration-500 hover:after:w-full md:text-base ${
                  scrolled
                    ? 'text-ink-green/70 hover:text-warm-brown'
                    : 'text-parchment/80 hover:text-maru-gold'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
