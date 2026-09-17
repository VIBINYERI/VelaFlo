import { AtSign, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="grid place-items-center w-8 h-8 rounded-full bg-red text-cream font-display text-base">一</span>
          <span className="font-display text-lg text-cream">Ichirame</span>
        </div>

        <nav className="flex gap-6 text-sm text-cream-dim">
          <a href="#menu" className="hover:text-gold transition-colors">Menu</a>
          <a href="#story" className="hover:text-gold transition-colors">Our Story</a>
          <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
          <a href="#location" className="hover:text-gold transition-colors">Location</a>
        </nav>

        <div className="flex gap-4 text-cream-dim">
          <a href="#" aria-label="Instagram" className="hover:text-gold transition-colors"><AtSign size={18} /></a>
          <a href="#" aria-label="Website" className="hover:text-gold transition-colors"><Globe size={18} /></a>
        </div>
      </div>
      <p className="text-center text-cream-dim/50 text-xs mt-8">
        © {new Date().getFullYear()} Ichirame Ramen. All rights reserved.
      </p>
    </footer>
  )
}
