import { motion } from 'framer-motion'
import { ABOUT_IMAGE } from '../data/content'

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-48 w-48 rounded-full bg-ink-green/10 blur-3xl" />

      <div className="mx-auto max-w-layout px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 font-serif text-sm tracking-[0.3em] text-warm-brown/70">
            — 关于玛露希尔 —
          </p>
          <h2 className="section-title">玛露希尔 · 多纳托</h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="parchment-card rotate-[-2deg] p-3 transition-transform hover:rotate-0">
              <img
                src={ABOUT_IMAGE}
                alt="玛露希尔角色立绘"
                className="aspect-[5/6] w-full rounded object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-lg border-2 border-dashed border-warm-brown/30 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="parchment-card p-8 md:p-10"
          >
            <div className="mb-6 h-px bg-gradient-to-r from-warm-brown/40 via-candle-orange/30 to-transparent" />

            <div className="space-y-4 font-serif text-base leading-relaxed text-ink-green/85 md:text-lg">
              <p>
                玛露希尔 · 多纳托，半精灵魔法师，莱欧斯小队的核心成员。
              </p>
              <p>
                魔法学校创校以来的第一才女，专攻古代禁忌魔法。50岁的她，有着金发绿瞳、尖耳朵和一颗少女心。喜欢甜饮料、鱼贝类和干果，讨厌吃魔物——但每次吃完都会说「真香」。
              </p>
              <p>
                她是小队的吐槽担当和颜艺担当，也是冒险者日志里最生动的注脚。这本插画集，记录了她从迷宫美食到魔法研究的每一个可爱瞬间。
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
