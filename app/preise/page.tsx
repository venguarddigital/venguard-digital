import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, ArrowRight, Zap, Star } from 'lucide-react'
import { FAQ } from '@/components/FAQ'

export const metadata: Metadata = {
  title: 'Preise – Transparente Webdesign-Pakete',
  description:
    'Faire und transparente Preise für Webdesign, Branding und Social Media. Starter ab 500€, Business ab 1.500€, Premium ab 3.000€.',
}

const packages = [
  {
    name: 'Starter',
    price: '500',
    subtitle: 'Perfekt für den Start',
    desc: 'Eine starke Landingpage, die dein Angebot klar kommuniziert und Anfragen generiert.',
    color: 'cyan',
    accentColor: '#00D4FF',
    glowColor: 'rgba(0,212,255,0.08)',
    borderColor: 'rgba(0,212,255,0.2)',
    featured: false,
    features: [
      'Onepager / Landingpage',
      'Vollständig responsives Design',
      'Kontaktformular',
      'Google Analytics Integration',
      'Grundlegende SEO-Optimierung',
      'SSL-Zertifikat Setup',
      '1 Revisionsrunde',
      'Lieferzeit: 3–5 Werktage',
    ],
    cta: 'Starter wählen',
  },
  {
    name: 'Business',
    price: '1.500',
    subtitle: 'Am beliebtesten',
    desc: 'Die ideale Lösung für wachsende Unternehmen, die professionell online auftreten wollen.',
    color: 'cyan-violet',
    accentColor: '#00D4FF',
    glowColor: 'rgba(0,212,255,0.12)',
    borderColor: 'rgba(0,212,255,0.4)',
    featured: true,
    features: [
      'Bis zu 5 Seiten',
      'Custom Design (kein Template)',
      'CMS-Integration',
      'Blog-System optional',
      'Erweiterte SEO-Optimierung',
      'Performance-Optimierung',
      'Social Media Integration',
      '3 Revisionsrunden',
      'Lieferzeit: 5–7 Werktage',
    ],
    cta: 'Business wählen',
  },
  {
    name: 'Premium',
    price: '3.000',
    subtitle: 'Alles inklusive',
    desc: 'Das komplette Paket für Unternehmen, die ein umfassendes digitales Fundament brauchen.',
    color: 'violet',
    accentColor: '#8B5CF6',
    glowColor: 'rgba(139,92,246,0.08)',
    borderColor: 'rgba(139,92,246,0.2)',
    featured: false,
    features: [
      'Unbegrenzte Seiten',
      'Premium Custom Design',
      'CMS + Blog vollständig',
      'E-Commerce optional',
      'Premium SEO-Paket',
      'Branding-Paket (Logo + Farben)',
      'Social Media Starter-Kit',
      'Speed Optimierung (Core Web Vitals)',
      'Unbegrenzte Revisionen',
      'Lieferzeit: 1–2 Wochen',
    ],
    cta: 'Premium wählen',
  },
]

const addons = [
  { name: 'Wartungspaket (monatlich)', price: 'ab 99€/Monat' },
  { name: 'Zusätzliche Seiten', price: 'ab 150€/Seite' },
  { name: 'Logo-Design', price: 'ab 299€' },
  { name: 'Social Media Betreuung', price: 'ab 299€/Monat' },
  { name: 'E-Commerce Integration', price: 'ab 499€' },
  { name: 'Fotografen-Koordination', price: 'auf Anfrage' },
]

export default function PreisePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,212,255,0.07) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="section-badge mb-6 inline-flex">Transparente Preise</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-6">
            Faire Preise.{' '}
            <span className="gradient-text">Keine Überraschungen.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Alle Preise sind Festpreise – du weißt vor Projektstart genau, was du
            bezahlst. Keine versteckten Kosten, keine unerwarteten Nachberechnungen.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative ${pkg.featured ? 'led-card-featured' : 'led-card'} p-8 ${
                pkg.featured ? 'md:-mt-4 md:mb-4' : ''
              }`}
              style={
                pkg.featured
                  ? {}
                  : {
                      boxShadow: pkg.featured
                        ? `0 0 40px ${pkg.glowColor}`
                        : undefined,
                    }
              }
            >
              {pkg.featured && (
                <div className="popular-badge mb-4 inline-flex">
                  <Star size={10} className="fill-cyan-DEFAULT" />
                  Beliebteste Wahl
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-syne font-800 text-xl text-white mb-1">
                  {pkg.name}
                </h3>
                <p className="text-[#A0A0A0] text-sm">{pkg.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-[#A0A0A0] text-sm">ab</span>
                <span
                  className="font-syne text-4xl font-800"
                  style={{ color: pkg.accentColor }}
                >
                  {pkg.price}€
                </span>
              </div>
              <p className="text-[#A0A0A0] text-sm mb-6 leading-relaxed">
                {pkg.desc}
              </p>

              <div className="glow-divider mb-6" />

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${pkg.accentColor}20`,
                        color: pkg.accentColor,
                      }}
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span className="text-[#D0D0D0] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/kontakt"
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                  pkg.featured
                    ? 'btn-glow text-black'
                    : 'btn-outline-glow'
                }`}
                style={
                  !pkg.featured
                    ? { color: pkg.accentColor, borderColor: `${pkg.accentColor}40` }
                    : {}
                }
              >
                {pkg.cta}
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-[#A0A0A0] text-sm mt-8">
          Alle Preise exkl. MwSt. · Zahlung: 50% bei Start, 50% bei Abnahme ·{' '}
          <Link href="/kontakt" className="text-cyan-DEFAULT hover:underline">
            Individuelle Anfrage stellen
          </Link>
        </p>
      </section>

      {/* Add-ons */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-badge mb-4 inline-flex">Extras</div>
            <h2 className="font-syne text-fluid-md font-800 mb-3">
              Add-ons &{' '}
              <span className="gradient-text">Erweiterungen.</span>
            </h2>
            <p className="text-[#A0A0A0]">
              Ergänze dein Paket mit optionalen Zusatzleistungen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {addons.map((addon, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-5 py-4 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div className="flex items-center gap-3">
                  <Zap size={14} className="text-cyan-DEFAULT/60" />
                  <span className="text-[#D0D0D0] text-sm">{addon.name}</span>
                </div>
                <span className="text-cyan-DEFAULT text-sm font-semibold">
                  {addon.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-badge mb-4 inline-flex">FAQ</div>
          <h2 className="font-syne text-fluid-md font-800 mb-3">
            Häufige{' '}
            <span className="gradient-text">Fragen.</span>
          </h2>
          <p className="text-[#A0A0A0]">
            Alles, was du wissen musst, bevor wir starten.
          </p>
        </div>
        <FAQ />
      </section>

      {/* Individual CTA */}
      <section className="py-16 px-6 text-center">
        <div
          className="max-w-2xl mx-auto rounded-2xl p-10"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(139,92,246,0.05))',
            border: '1px solid rgba(0,212,255,0.12)',
          }}
        >
          <h2 className="font-syne text-2xl font-800 mb-3">
            Nichts passt genau?
          </h2>
          <p className="text-[#A0A0A0] mb-7">
            Kein Problem. Schreib uns einfach, was du brauchst – wir erstellen ein
            individuelles Angebot für dich.
          </p>
          <Link
            href="/kontakt"
            className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-black"
          >
            Individuelles Angebot anfragen
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
