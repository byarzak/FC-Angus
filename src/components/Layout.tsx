import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { farm } from '../data'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#211d19] text-[#f6f1e7]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#211d19]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex items-baseline gap-3" aria-label="FC Agnes home">
            <span className="font-display text-[29px] tracking-[0.08em]">FC AGNES</span>
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.22em] text-[#c2410c] sm:inline">Cattle Co.</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[#c2410c] ${
                    isActive ? 'text-[#c2410c]' : 'text-[#f6f1e7]/80'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/contact"
            className="hidden items-center gap-2 border-b border-[#f6f1e7] pb-1 text-[12px] font-semibold uppercase tracking-[0.14em] lg:flex"
          >
            Visit the farm <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-[#211d19] px-5 py-5 lg:hidden" aria-label="Mobile navigation">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className="block border-b border-white/10 py-4 font-display text-2xl">
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="pt-[76px]">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-[#16130f]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12 lg:py-20">
          <div>
            <p className="font-display text-3xl tracking-[0.08em]">FC AGNES</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#c2410c]">Cattle Co.</p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#d8d2c6]">Family-owned cattle, bold futures. Raising, breeding and selling quality cattle in Stockton, Illinois.</p>
          </div>
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#c2410c]">Visit</p>
            <p className="text-sm leading-7">{farm.address}</p>
          </div>
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#c2410c]">Contact</p>
            <p className="text-sm leading-7">{farm.phone}<br />{farm.email}</p>
          </div>
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#c2410c]">Hours</p>
            {farm.hours.slice(1).map(([day, time]) => (
              <p key={day} className="flex justify-between text-sm leading-7"><span>{day}</span><span>{time}</span></p>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between border-t border-white/10 px-5 py-6 text-xs text-[#bdbbb2] sm:px-8 lg:px-12">
          <p>© 2026 FC Agnes Cattle Co.</p>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-sm font-semibold uppercase tracking-[0.12em] hover:text-white">Instagram</a>
        </div>
      </footer>
    </div>
  )
}
