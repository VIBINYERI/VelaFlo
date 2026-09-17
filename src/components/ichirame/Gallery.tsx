const labels = [
  'Tonkotsu close-up',
  'Restaurant counter',
  'Fresh noodle pull',
  'Gyoza plate',
  'Chef at the pass',
  'Dining room',
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <span className="text-gold text-xs uppercase tracking-widest">Gallery</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3">A Peek Inside</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {labels.map((label, i) => (
            <div
              key={label}
              className={`rounded-xl border border-border flex items-center justify-center p-4 text-center ${
                i === 0 ? 'col-span-2 sm:col-span-1 aspect-[4/3] sm:aspect-square' : 'aspect-square'
              }`}
              style={{
                background: `linear-gradient(${135 + i * 25}deg, #2a231d, #17130f)`,
              }}
            >
              <span className="text-cream-dim/70 text-xs">{label}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-cream-dim/60 text-xs mt-8">
          Swap these placeholders with real photos of the food, counter, and dining room.
        </p>
      </div>
    </section>
  )
}
