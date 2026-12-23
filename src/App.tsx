import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Box, Check, ChevronDown, Menu, MessageCircle, Phone, Rocket, Star, Store, X } from 'lucide-react'
import { siteConfig as c } from './data/siteConfig'

const waLink = (msg: string) => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`
const external = { target: '_blank', rel: 'noopener noreferrer' } as const
const icons: Record<string, typeof Box> = { rocket: Rocket, store: Store, box: Box }
const links = ['Services', 'Portfolio', 'Pricing', 'Process', 'FAQ']
const firstName = c.name.split(' ')[0]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="wrap py-16 md:py-24">
      <h2 className="mb-10 text-3xl md:text-4xl">{title}</h2>
      {children}
    </section>
  )
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2 text-slate-light">
      {items.map((f) => (
        <li key={f} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" />{f}</li>
      ))}
    </ul>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const items = links.map((l) => (
    <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2 text-slate-light hover:text-primary">{l}</a>
  ))
  const cta = <a href={waLink(c.waMessages.general)} {...external} className="btn-primary !py-2"><MessageCircle className="h-4 w-4" />WhatsApp</a>
  return (
    <header className="sticky top-0 z-40 border-b border-creamDark bg-cream/90 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-2xl font-bold">{firstName}<span className="text-primary">.</span></a>
        <div className="hidden items-center gap-7 md:flex">{items}{cta}</div>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="wrap flex flex-col gap-1 pb-5 md:hidden">{items}{cta}</div>}
    </header>
  )
}

function Hero() {
  return (
    <div id="top" className="wrap py-16 md:py-28">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="inline-flex items-center gap-2 rounded-full border border-creamDark bg-white px-4 py-1.5 text-sm">
          <span className="h-2 w-2 rounded-full bg-green-500" />Available for new projects · {c.city.split(',')[0]}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
          Aapka business. <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">Online.</span> Modern.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-light">{c.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={waLink(c.waMessages.general)} {...external} className="btn-primary"><MessageCircle className="h-5 w-5" />WhatsApp karein</a>
          <a href="#portfolio" className="btn-outline">Demo dekhiye</a>
        </div>
      </motion.div>
      <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-creamDark pt-8 md:grid-cols-4">
        {c.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-sm text-slate-muted">{s.label}</dt>
            <dd className="font-display text-3xl font-bold">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Services() {
  return (
    <Section id="services" title="Services">
      <div className="grid gap-6 md:grid-cols-3">
        {c.services.map((s) => {
          const Icon = icons[s.icon] ?? Box
          return (
            <article key={s.title} className="card transition hover:-translate-y-1">
              <Icon className="h-9 w-9 text-primary" />
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-slate-muted">{s.desc}</p>
              <Features items={s.features} />
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function Portfolio() {
  return (
    <Section id="portfolio" title="Demo websites">
      <div className="grid gap-6 md:grid-cols-2">
        {c.projects.map((p) => (
          <article key={p.title} className="card overflow-hidden !p-0">
            <div className={`grid h-52 place-items-center bg-gradient-to-br text-7xl ${p.gradient}`} aria-hidden="true">{p.emoji}</div>
            <div className="p-7">
              <h3 className="text-2xl">{p.title}</h3>
              <p className="text-sm text-slate-muted">{p.subtitle}</p>
              <p className="mt-3 text-slate-light">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => <li key={t} className="rounded-full bg-cream px-3 py-1 text-sm">{t}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={p.demoUrl || waLink(`Hi ${c.name}, mujhe ${p.title} ka live demo bhejiye.`)} {...external} className="btn-outline">Live Demo</a>
                <a href={waLink(`Hi ${c.name}, mujhe ${p.title} jaisi site chahiye.`)} {...external} className="btn-primary">Aisi site chahiye</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Process() {
  return (
    <Section id="process" title="Kaam kaise hota hai">
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {c.process.map((p) => (
          <li key={p.step} className="border-t-2 border-primary pt-4">
            <span className="font-display text-5xl font-bold text-primary">{p.step}</span>
            <h3 className="mt-3 text-xl">{p.title}</h3>
            <p className="mt-2 text-slate-light">{p.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Pricing() {
  const messages = [c.waMessages.starter, c.waMessages.business, c.waMessages.premium]
  return (
    <Section id="pricing" title="Pricing">
      <div className="grid gap-6 md:grid-cols-3">
        {c.pricing.map((p, i) => (
          <article key={p.name} className={`card flex flex-col ${p.highlight ? '!border-2 !border-primary !shadow-glow' : ''}`}>
            <h3 className="text-xl">{p.name}</h3>
            <p className="text-sm text-slate-muted">{p.desc}</p>
            <p className="mt-4 font-display text-4xl font-bold">{p.price}</p>
            <Features items={p.features} />
            <div className="mt-auto pt-7">
              <a href={waLink(messages[i] ?? c.waMessages.general)} {...external} className={`w-full ${p.highlight ? 'btn-primary' : 'btn-outline'}`}>WhatsApp par poochhein</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Testimonials() {
  if (!c.testimonials.length) return null
  return (
    <Section id="testimonials" title="Client reviews">
      <div className="grid gap-6 md:grid-cols-3">
        {c.testimonials.map((t) => (
          <figure key={t.name} className="card">
            <div className="flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }, (_, i) => <Star key={i} className="h-5 w-5 fill-primary text-primary" />)}
            </div>
            <blockquote className="mt-4 text-slate-light">{t.text}</blockquote>
            <figcaption className="mt-5 font-semibold">{t.name}<span className="block text-sm font-normal text-slate-muted">{t.business}</span></figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

function FAQ() {
  const [active, setActive] = useState<number | null>(0)
  return (
    <Section id="faq" title="Aam sawaal">
      <div className="max-w-3xl divide-y divide-creamDark rounded-3xl border border-creamDark bg-white px-6 shadow-soft">
        {c.faqs.map((f, i) => (
          <div key={f.q}>
            <button className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold" onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}>
              {f.q}
              <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${active === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {active === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="pb-5 text-slate-light">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  )
}

function CTA() {
  return (
    <div className="wrap py-16">
      <div className="rounded-3xl bg-slate px-6 py-14 text-center text-white">
        <h2 className="mx-auto max-w-2xl text-3xl md:text-5xl">Aapke business ki website kab shuru karein?</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={waLink(c.waMessages.general)} {...external} className="btn-primary"><MessageCircle className="h-5 w-5" />WhatsApp</a>
          <a href={`tel:+91${c.phone}`} className="btn border border-white/30 hover:bg-white/10"><Phone className="h-5 w-5" />Call karein</a>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-creamDark bg-white pb-24 pt-12">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{c.name}</p>
          <p className="text-slate-muted">{c.role}, {c.city}</p>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Quick links">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-primary">{l}</a>)}
        </nav>
        <address className="not-italic">
          <a className="block hover:text-primary" href={`tel:+91${c.phone}`}>+91 {c.phone}</a>
          <a className="block break-all hover:text-primary" href={`mailto:${c.email}`}>{c.email}</a>
          <a className="block hover:text-primary" href={waLink(c.waMessages.general)} {...external}>WhatsApp</a>
        </address>
      </div>
      <p className="wrap mt-8 text-sm text-slate-muted">© {new Date().getFullYear()} {c.name}. All rights reserved.</p>
    </footer>
  )
}

function FloatingWA() {
  return (
    <a href={waLink(c.waMessages.general)} {...external} aria-label="WhatsApp par chat karein" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110">
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><Services /><Portfolio /><Process /><Pricing /><Testimonials /><FAQ /><CTA />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}
