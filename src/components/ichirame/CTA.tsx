export default function CTA() {
  return (
    <section id="order" className="relative bg-red py-20 overflow-hidden">
      <div className="absolute inset-0 seigaiha-bg opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-cream mb-5">Hungry Already?</h2>
        <p className="text-cream/85 max-w-lg mx-auto mb-8">
          Order online for pickup or delivery and have a hot bowl waiting for
          you in about 12 minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+15551234567"
            className="rounded-full bg-ink hover:bg-charcoal transition-colors px-7 py-3.5 text-sm font-semibold text-cream"
          >
            Call to Order
          </a>
          <a
            href="#menu"
            className="rounded-full border border-cream/40 hover:border-cream transition-colors px-7 py-3.5 text-sm font-semibold text-cream"
          >
            Browse Menu
          </a>
        </div>
      </div>
    </section>
  )
}
