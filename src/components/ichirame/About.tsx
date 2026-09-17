import { motion } from 'framer-motion'
import { ChefHat, Flame, Wheat } from 'lucide-react'

const points = [
  { icon: Flame, title: '18-Hour Broth', text: 'Pork bones simmered low and slow every single night for tomorrow’s bowls.' },
  { icon: Wheat, title: 'Noodles Daily', text: 'Fresh alkaline noodles cut in-house each morning — never frozen, never shipped.' },
  { icon: ChefHat, title: 'Family Recipe', text: 'A tare passed down three generations, tuned in our kitchen since we opened.' },
]

export default function About() {
  return (
    <section id="story" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1 aspect-[4/5] rounded-2xl border border-border flex items-center justify-center"
          style={{ background: 'linear-gradient(160deg, #2a231d, #17130f)' }}
        >
          <p className="text-cream-dim text-sm px-10 text-center">Photo of the kitchen / founder goes here</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2"
        >
          <span className="text-gold text-xs uppercase tracking-widest">Our Story</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 mb-6 leading-tight">
            One bowl at a time, since we lit the first burner.
          </h2>
          <p className="text-cream-dim leading-relaxed mb-6">
            Ichirame started as a 12-seat counter with one pot of broth and a
            promise: never cut corners on the base. Today we still simmer
            every batch overnight, pull noodles fresh each morning, and plate
            every bowl like it's the only one that matters — because to the
            person eating it, it is.
          </p>

          <div className="space-y-6">
            {points.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="flex gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-surface border border-border flex items-center justify-center text-gold">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-cream font-semibold mb-1">{p.title}</h3>
                    <p className="text-cream-dim text-sm leading-relaxed">{p.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
