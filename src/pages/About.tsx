import { Link } from 'react-router-dom'
import { Heart, Leaf, Users, ArrowRight } from 'lucide-react'
import { family } from '../data'

const values = [
  {
    icon: Heart,
    title: 'Family first',
    detail: 'Every decision starts with the people and the land behind the herd.',
  },
  {
    icon: Leaf,
    title: 'Land stewardship',
    detail: 'Pasture, water and habitat are managed for the long term.',
  },
  {
    icon: Users,
    title: 'Community rooted',
    detail: 'Tours, school visits and local partnerships keep us connected.',
  },
]

export default function About() {
  return (
    <>
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">About us</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.02] tracking-[-0.02em] sm:text-6xl">A family farm with a bold future</h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-cream/80">
            FC Agnes is a family-owned cattle farm in Stockton, Illinois. For over three decades we have raised, bred and sold quality cattle, guided by the same values that started it: care for the land, the herd and the people.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
        <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Our story</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm leading-8 text-ink/70">
              Harold and Margaret Agnes started FC Agnes in 1988 with a small herd and a big belief: good cattle, honest work and a farm that lasts. Over the years the family grew to four generations, and the herd now includes more than a hundred head across several breeds.
            </p>
            <p className="mt-5 text-sm leading-8 text-ink/70">
              Today the farm runs a focused breeding program, direct cattle sales and guided farm tours. We are proud to be part of the Stockton community and to raise cattle that buyers trust.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="border border-black/10 bg-paper p-7">
                  <div className="flex h-12 w-12 items-center justify-center bg-ink text-cream">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{value.detail}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Meet the family</h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {family.map((member) => (
              <div key={member.name} className="border border-black/10 bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:border-rust">
                <div className="flex h-14 w-14 items-center justify-center bg-ink font-display text-2xl text-cream">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-5 font-display text-2xl">{member.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rust">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-ink/70">{member.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-ink px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition hover:-translate-y-1 hover:bg-rust"
            >
              Visit the farm <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
