import { motion } from 'framer-motion'
import { HERO_IMAGE } from '../data/content'
import TextType from './TextType'
import ShinyText from './ShinyText'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* 若有背景视频，将下方 div 替换为 <video autoPlay muted loop playsInline src="/videos/hero.mp4"> */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full animate-slow-zoom bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          role="img"
          aria-label="玛露希尔 · 森林野餐场景"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-deep-brown/40 to-parchment/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,160,74,0.15)_0%,transparent_70%)]" />
      </div>



      <div className="relative z-10 mx-auto max-w-layout px-6 text-center md:px-10 lg:px-16">
        <ShinyText
          text="玛露西尔's space"
          speed={3}
          color="#c9a96e"
          shineColor="#ffe8b0"
          spread={120}
          direction="left"
          className="mb-4 font-serif text-sm tracking-[0.4em] md:text-base"
        />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="font-hand text-5xl leading-tight text-parchment candle-glow md:text-7xl lg:text-8xl"
        >
          玛露希尔 · 迷宫美食日记
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl"
        >
          <TextType
            as="p"
            text={[
              "在迷宫的烛光下，记录每一道魔物料理与每一次冒险心跳",
              "探索魔法世界的美味，开启舌尖上的奇幻之旅",
              "一起享受这份来自迷宫的温暖与惊喜"
            ]}
            typingSpeed={75}
            pauseDuration={2000}
            showCursor={true}
            cursorCharacter="|"
            loop={true}
            className="font-serif text-base leading-relaxed text-parchment/80 md:text-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#portfolio"
            className="group relative overflow-hidden rounded-full border-2 border-maru-gold/60 bg-warm-brown/30 px-8 py-3 font-serif text-sm tracking-widest text-parchment backdrop-blur-sm transition-all hover:border-maru-gold hover:bg-warm-brown/50 md:text-base"
          >
            <span className="relative z-10">进入作品集</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-maru-gold/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
        </motion.div>
      </div>

      {/* 滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-parchment/60"
        >
          <span className="font-serif text-xs tracking-widest">向下滚动</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
