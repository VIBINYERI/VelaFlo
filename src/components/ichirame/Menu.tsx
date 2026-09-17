import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { menu } from '../../data/menu'

export default function Menu() {
  const [activeId, setActiveId] = useState(menu[0].id)
  const active = menu.find((c) => c.id === activeId) ?? menu[0]

  return (
    <section id="menu" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <span className="text-gold text-xs uppercase tracking-widest">The Menu</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3">What's Cooking</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors border ${
                activeId === c.id
                  ? 'bg-red border-red text-cream'
                  : 'border-border text-cream-dim hover:border-gold hover:text-gold'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {active.items.map((item) => (
              <div
                key={item.name}
                className="flex justify-between gap-4 rounded-xl border border-border bg-surface/60 p-5"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-cream font-semibold">{item.name}</h3>
                    {item.tag && (
                      <span className="text-[10px] uppercase tracking-wide text-gold border border-gold/40 rounded-full px-2 py-0.5">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-cream-dim text-sm mt-1.5 leading-relaxed">{item.description}</p>
                </div>
                <div className="font-display text-lg text-gold shrink-0">{item.price}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-cream-dim/60 text-xs mt-10">
          Menu items and prices shown are placeholders for this draft — swap in your real lineup before launch.
        </p>
      </div>
    </section>
  )
}
