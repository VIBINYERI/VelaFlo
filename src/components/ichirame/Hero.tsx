import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const stats = [
  { value: '15+', label: 'Years of Craft' },
  { value: '18hr', label: 'Simmered Broth' },
  { value: '4.9', label: 'Average Rating' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 seigaiha-bg noise-overlay pointer-events-none" />
      <div
        className="absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #b7231f, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-widest text-gold mb-6">
            <Star size={13} className="fill-gold text-gold" />
            Handcrafted since day one
          </div>

          <h1 className="font-display text-balance text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-cream mb-6">
            Ramen made <span className="text-red">slow</span>, served fast.
          </h1>

          <p className="text-cream-dim text-lg max-w-md mb-10 leading-relaxed">
            Ichirame simmers every broth for up to 18 hours and pulls fresh
            noodles daily. Order online for pickup and delivery, or pull up a
            stool and watch the bowls fly.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#order"
              className="rounded-full bg-red hover:bg-red-deep transition-colors px-7 py-3.5 text-sm font-semibold text-cream"
            >
              Order Online
            </a>
            <a
              href="#menu"
              className="rounded-full border border-border hover:border-gold transition-colors px-7 py-3.5 text-sm font-semibold text-cream-dim"
            >
              View Menu
            </a>
          </div>

          <div className="flex gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl text-gold">{s.value}</div>
                <div className="text-xs uppercase tracking-wide text-cream-dim/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative aspect-square rounded-full mx-auto max-w-md w-full"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #3a2a1e, #17130f 70%)',
            boxShadow: '0 0 0 1px rgba(212,178,122,0.15), 0 40px 80px -30px rgba(0,0,0,0.6)',
          }}
        >
          <div className="absolute inset-6 rounded-full border border-border flex items-center justify-center">
            <div className="text-center px-8">
              <div className="font-display text-7xl text-red mb-2">一</div>
              <p className="text-cream-dim text-sm">
                Photo of our signature Tonkotsu Original goes here
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
