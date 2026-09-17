import { Bike, CalendarCheck, Leaf, Timer } from 'lucide-react'

const features = [
  { icon: Timer, title: 'Ready in ~12 min', text: 'Order ahead online and skip the line entirely.' },
  { icon: Bike, title: 'Delivery & Pickup', text: 'Islandwide delivery, or grab it hot at the counter.' },
  { icon: Leaf, title: 'Vegan Options', text: 'Kombu-based broths and plant-forward bowls, always on the menu.' },
  { icon: CalendarCheck, title: 'Group Reservations', text: 'Booking for 6+? We’ll set the table before you arrive.' },
]

export default function Features() {
  return (
    <section className="bg-charcoal py-20 border-y border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f) => {
          const Icon = f.icon
          return (
            <div key={f.title} className="text-center sm:text-left">
              <div className="inline-flex w-12 h-12 rounded-full bg-red/15 text-red items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="text-cream font-semibold mb-1.5">{f.title}</h3>
              <p className="text-cream-dim text-sm leading-relaxed">{f.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
