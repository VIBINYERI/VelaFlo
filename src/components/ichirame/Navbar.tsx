import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X } from 'lucide-react'

const links = [
  { href: '#menu', label: 'Menu' },
  { href: '#story', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Location' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/95 backdrop-blur border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-18 flex items-center justify-between" style={{ height: '4.5rem' }}>
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-red text-cream font-display text-lg">一</span>
          <span className="font-display text-xl tracking-wide text-cream">Ichirame</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-cream-dim hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#order"
            className="rounded-full bg-red hover:bg-red-deep transition-colors px-5 py-2.5 text-sm font-semibold text-cream"
          >
            Order Online
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-cream"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <MenuIcon size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink border-t border-border px-5 pb-6 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-cream-dim text-base">
              {l.label}
            </a>
          ))}
          <a
            href="#order"
            onClick={() => setOpen(false)}
            className="rounded-full bg-red text-center px-5 py-3 text-sm font-semibold text-cream"
          >
            Order Online
          </a>
        </div>
      )}
    </header>
  )
}
