import { useState } from 'react'
import { motion } from 'framer-motion'
import { MARCILLE, RELATIONSHIPS } from '../data/content'

function polarPosition(index, total, radiusPercent) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2
  return {
    x: 50 + radiusPercent * Math.cos(angle),
    y: 50 + radiusPercent * Math.sin(angle),
    angle,
  }
}

function CharacterNode({ person, position, isActive, onSelect }) {
  return (
    <div
      className="absolute z-10"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.08 }}
        onClick={() => onSelect(person.id)}
        className="focus:outline-none"
      >
        <div className="relative">
          <div
            className={`h-16 w-16 overflow-hidden rounded-full border-2 shadow-[0_4px_16px_rgba(92,64,51,0.2)] transition-all md:h-20 md:w-20 ${
              isActive
                ? 'border-candle-orange ring-2 ring-candle-orange/40'
                : 'border-warm-brown/50 hover:border-warm-brown'
            }`}
          >
            <img
              src={person.image}
              alt={person.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span
            className={`absolute top-full mt-2 whitespace-nowrap font-hand text-base md:text-lg ${
              isActive ? 'text-warm-brown' : 'text-ink-green/80'
            }`}
          >
            {person.name}
          </span>
        </div>
      </motion.button>
    </div>
  )
}

export default function Relationships() {
  const [activeId, setActiveId] = useState(RELATIONSHIPS[0]?.id)
  const active = RELATIONSHIPS.find((p) => p.id === activeId) ?? RELATIONSHIPS[0]
  const radius = 38

  return (
    <section id="relationships" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute bottom-1/4 left-0 h-48 w-48 rounded-full bg-ink-green/10 blur-3xl" />

      <div className="mx-auto max-w-layout px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 font-serif text-sm tracking-[0.3em] text-warm-brown/70">
            — 角色关系 —
          </p>
          <h2 className="section-title">羁绊之人</h2>
          <p className="mx-auto mt-4 max-w-lg font-serif text-base text-ink-green/70">
            以玛露西尔为中心，与重要角色的羁绊连线
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl">
          <div className="parchment-card p-6 md:p-10">
            <div className="relative mx-auto aspect-square w-full max-w-xl">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="rgba(139,107,77,0.15)"
                  strokeWidth="0.3"
                  strokeDasharray="1.5 1.5"
                />
                {RELATIONSHIPS.map((person, index) => {
                  const pos = polarPosition(index, RELATIONSHIPS.length, radius)
                  return (
                    <motion.line
                      key={person.id}
                      x1="50"
                      y1="50"
                      x2={pos.x}
                      y2={pos.y}
                      stroke="rgba(139,107,77,0.35)"
                      strokeWidth="0.35"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={activeId === person.id ? 'stroke-candle-orange/60' : ''}
                    />
                  )
                })}
              </svg>

              {/* 中心：玛露西尔 */}
              <div
                className="absolute left-1/2 top-1/2 z-20"
                style={{ transform: 'translate(-50%, -50%)' }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="relative">
                    <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-maru-gold shadow-[0_0_24px_rgba(212,168,83,0.35)] md:h-32 md:w-32">
                      <img
                        src={MARCILLE.image}
                        alt={MARCILLE.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="absolute top-full mt-2 font-hand text-xl text-warm-brown candle-glow md:text-2xl">
                      {MARCILLE.name}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* 环绕角色 */}
              {RELATIONSHIPS.map((person, index) => (
                <CharacterNode
                  key={person.id}
                  person={person}
                  position={polarPosition(index, RELATIONSHIPS.length, radius)}
                  isActive={activeId === person.id}
                  onSelect={setActiveId}
                />
              ))}
            </div>

            {/* 关系描述 */}
            <motion.div
              key={active?.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 border-t border-warm-brown/20 pt-6 text-center"
            >
              <p className="mb-2 font-hand text-2xl text-warm-brown">{active?.name}</p>
              <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-ink-green/85">
                {active?.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
