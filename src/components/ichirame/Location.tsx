import { Clock, MapPin, Phone } from 'lucide-react'

const hours = [
  { day: 'Mon – Thu', time: '11:00 AM – 9:30 PM' },
  { day: 'Fri – Sat', time: '11:00 AM – 10:30 PM' },
  { day: 'Sun', time: '12:00 PM – 9:00 PM' },
]

export default function Location() {
  return (
    <section id="location" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-start">
        <div
          className="aspect-[4/3] rounded-2xl border border-border flex items-center justify-center"
          style={{ background: 'linear-gradient(160deg, #2a231d, #17130f)' }}
        >
          <span className="text-cream-dim text-sm">Map embed goes here</span>
        </div>

        <div>
          <span className="text-gold text-xs uppercase tracking-widest">Visit Us</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 mb-8">Find the Counter</h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin className="text-red shrink-0" size={22} />
              <div>
                <p className="text-cream font-semibold">Address</p>
                <p className="text-cream-dim text-sm">123 Noodle Lane, Suite 4, Your City</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-red shrink-0" size={22} />
              <div>
                <p className="text-cream font-semibold">Phone</p>
                <p className="text-cream-dim text-sm">(555) 123-4567</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-red shrink-0" size={22} />
              <div className="w-full">
                <p className="text-cream font-semibold mb-1.5">Hours</p>
                <div className="space-y-1">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm text-cream-dim max-w-xs">
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <a
            href="#order"
            className="inline-block mt-8 rounded-full bg-red hover:bg-red-deep transition-colors px-7 py-3.5 text-sm font-semibold text-cream"
          >
            Get Directions & Order
          </a>
        </div>
      </div>
    </section>
  )
}
