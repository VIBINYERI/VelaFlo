import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Priya R.',
    text: 'Best tonkotsu I’ve had outside Japan. The broth is unreal — rich but not heavy. Ordering online was quick too.',
  },
  {
    name: 'Daniel K.',
    text: 'Spicy miso is my go-to. Noodles always have that perfect bite. Delivery showed up still steaming.',
  },
  {
    name: 'Mei T.',
    text: 'Loved the vegan shio bowl — didn’t feel like an afterthought at all. Staff are genuinely warm too.',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <span className="text-gold text-xs uppercase tracking-widest">Reviews</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3">What Guests Say</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-xl border border-border bg-surface/60 p-6">
              <div className="flex gap-1 text-gold mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold" />
                ))}
              </div>
              <p className="text-cream-dim text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
              <p className="text-cream text-sm font-semibold">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
