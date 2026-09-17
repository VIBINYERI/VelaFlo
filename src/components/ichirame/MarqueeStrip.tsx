const words = [
  'Tonkotsu Original',
  'Handmade Noodles',
  'Spicy Miso',
  'Order Online',
  'Free Pickup',
  'Black Garlic Ramen',
  'Open Daily 11–10',
]

export default function MarqueeStrip() {
  const loop = [...words, ...words]
  return (
    <div className="bg-red overflow-hidden border-y border-red-deep">
      <div className="flex whitespace-nowrap py-3 animate-marquee">
        {loop.map((w, i) => (
          <span key={i} className="flex items-center gap-4 px-6 text-cream text-sm font-semibold uppercase tracking-wide">
            {w}
            <span className="text-cream/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
