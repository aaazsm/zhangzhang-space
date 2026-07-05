import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/content'
import ImageViewer from './ImageViewer'

function PortfolioCard({ item, index, onDoubleClick }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group cursor-pointer"
      onDoubleClick={() => onDoubleClick(item.image)}
    >
      <motion.div
        whileHover={{ y: -12, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="parchment-card overflow-hidden"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform duration-500 group-hover:translate-y-0">
            <p className="font-hand text-xl text-parchment">{item.title}</p>
            <p className="font-serif text-sm text-parchment/80">双击放大</p>
          </div>
        </div>
        <div className="border-t border-warm-brown/20 px-4 py-3">
          <h3 className="font-serif text-sm text-ink-green">{item.title}</h3>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('character')
  const [viewerImage, setViewerImage] = useState(null)

  const filteredItems = PORTFOLIO_ITEMS.filter(
    (item) => item.category === activeCategory
  )

  return (
    <>
      <section id="portfolio" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-candle-orange/10 blur-3xl" />

        <div className="mx-auto max-w-layout px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center md:mb-16"
          >
            <p className="mb-2 font-serif text-sm tracking-[0.3em] text-warm-brown/70">
              — 作品集 —
            </p>
            <h2 className="section-title">迷宫里的画稿</h2>
            <p className="mx-auto mt-4 max-w-lg font-serif text-base text-ink-green/70">
              从角色立绘到日常 Q 版，记录迷宫饭世界的每一个瞬间
            </p>
          </motion.div>

          {/* 分类标签 */}
          <div className="mb-12 flex flex-wrap justify-center gap-3 md:gap-4">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full border-2 px-5 py-2 font-serif text-sm tracking-wider transition-all md:px-7 md:py-2.5 md:text-base ${
                  activeCategory === cat.id
                    ? 'border-warm-brown bg-warm-brown text-parchment shadow-[0_4px_16px_rgba(139,107,77,0.3)]'
                    : 'border-warm-brown/30 bg-parchment/50 text-ink-green hover:border-warm-brown/60 hover:bg-warm-brown/10'
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 -z-10 rounded-full bg-warm-brown"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* 作品网格 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredItems.map((item, index) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  index={index}
                  onDoubleClick={setViewerImage}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <ImageViewer
        isOpen={!!viewerImage}
        image={viewerImage}
        onClose={() => setViewerImage(null)}
      />
    </>
  )
}
