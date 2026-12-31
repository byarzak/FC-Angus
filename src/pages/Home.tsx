import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Beef,
  Dna,
  Map,
  Sprout,
  Tractor,
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'
import { services, stats, herd, farm } from '../data'

const serviceIcons: Record<string, typeof Beef> = {
  beef: Beef,
  dna: Dna,
  map: Map,
  sprout: Sprout,
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-rust/20 blur-3xl" />
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">Angus cattle operation · Freeport, Illinois</p>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Family cattle.
              <br />
              <span className="text-rust">Bold futures.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-cream/80">
              FC Angus, LLC is an active Angus cattle operation providing cattle sales, breeding and consignments in the Freeport, Illinois area.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition hover:-translate-y-1 hover:bg-orange-700"
              >
                Visit the farm <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="border-b border-cream pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition hover:border-rust hover:text-rust"
              >
                Our story
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden">
            <img
              src="/cattle-1.jpg"
              alt="Cattle on the farm"
              className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-[520px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-cream sm:p-8">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]"><Tractor size={16} /> Live on the pasture</p>
              <p className="mt-2 font-display text-2xl">The herd, in their element</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-cream">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px bg-black/10 px-5 py-10 sm:px-8 md:grid-cols-4 lg:px-12">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-cream p-6 text-center">
              <p className="font-display text-5xl text-ink">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">What we do</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Services &amp; offerings</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-ink/70">From breeding to sales, the operation is focused on sound cattle and informed buyer relationships.</p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon] ?? Beef
            return (
              <div key={service.title} className="group border border-black/10 bg-paper p-8 transition duration-300 hover:-translate-y-1 hover:border-rust hover:shadow-[0_24px_48px_rgba(33,29,25,0.12)]">
                <div className="flex h-14 w-14 items-center justify-center bg-ink text-cream transition group-hover:bg-rust">
                  <Icon size={24} />
                </div>
                <h3 className="mt-6 font-display text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/70">{service.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-rust">{service.detail}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">The herd</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Meet the cattle</h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {herd.map((animal) => (
              <div key={animal.name} className="group overflow-hidden border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-rust">
                <img src={animal.image} alt={animal.name} className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="font-display text-2xl">{animal.name}</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rust">{animal.breed}</p>
                  </div>
                  <ArrowRight size={18} className="text-cream/50 transition group-hover:translate-x-1 group-hover:text-rust" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border border-black/10 bg-paper p-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">Plan a visit</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Come see the herd in person</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-ink/70">Schedule a cattle visit or ask for information about available consignments and breeding opportunities.</p>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <span className="flex items-center gap-3"><MapPin size={18} className="text-rust" /> {farm.address}</span>
            <span className="flex items-center gap-3"><Phone size={18} className="text-rust" /> {farm.phone}</span>
            <span className="flex items-center gap-3"><Mail size={18} className="text-rust" /> {farm.email}</span>
            <span className="flex items-center gap-3"><Clock size={18} className="text-rust" /> Visits by appointment</span>
          </div>
        </div>
      </section>
    </>
  )
}
