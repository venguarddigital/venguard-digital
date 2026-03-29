import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronDown,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Globe,
  Palette,
  Share2,
  BadgeEuro,
  Eye,
  Send,
  Rocket,
  CheckCircle,
  Clock,
  Code2,
  Sparkles,
} from 'lucide-react'
import { HeroBackground } from '@/components/HeroBackground'
import { HomeAnimations } from './HomeAnimations'

export const metadata: Metadata = {
  title: 'Venguard Digital – Webdesign & Branding Agentur Wien',
}

const services = [
  {
    icon: Globe,
    title: 'Webdesign & Entwicklung',
    desc: 'Schnelle, moderne Websites gebaut mit Next.js und React. Responsive, SEO-optimiert und auf Konversion ausgelegt.',
    color: 'cyan' as const,
    features: ['Responsive Design', 'SEO-optimiert', 'CMS-Integration'],
  },
  {
    icon: Palette,
    title: 'Branding & Identität',
    desc: 'Von Logo bis Brand Guidelines – wir entwickeln eine starke visuelle Identität, die dein Unternehmen einzigartig macht.',
    color: 'violet' as const,
    features: ['Logo-Design', 'Brand Guidelines', 'Visuelle Identität'],
  },
  {
    icon: Share2,
    title: 'Social Media',
    desc: 'Strategisches Content-Marketing, professionelle Grafiken und Community-Management für deine Social-Media-Kanäle.',
    color: 'cyan' as const,
    features: ['Content-Strategie', 'Grafik-Design', 'Community Management'],
  },
]

const steps = [
  {
    num: '01',
    icon: Send,
    title: 'Anfrage senden',
    desc: 'Füll unser kurzes Formular aus und erzähl uns von deinem Projekt. Dauert nur 60 Sekunden.',
    color: 'cyan' as const,
  },
  {
    num: '02',
    icon: Eye,
    title: 'Kostenlose Vorschau erhalten',
    desc: 'Wir erstellen dir eine individuelle Vorschau deiner Website – komplett kostenlos und unverbindlich.',
    color: 'violet' as const,
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Entscheiden & Live gehen',
    desc: 'Gefällt dir das Design? Dann geht\'s los. Deine Website ist innerhalb weniger Tage online.',
    color: 'cyan' as const,
  },
]

const usps = [
  {
    icon: BadgeEuro,
    title: 'Transparente Festpreise',
    desc: 'Du weißt vor Projektstart genau, was du bezahlst. Keine Überraschungen, keine Nachberechnungen.',
  },
  {
    icon: Zap,
    title: 'Blitzschnelle Lieferung',
    desc: 'Deine Website geht in wenigen Tagen live – ohne Kompromisse bei Design oder Qualität.',
  },
  {
    icon: Code2,
    title: 'Kein Baukasten',
    desc: 'Jede Website wird individuell designed und entwickelt. Kein WordPress-Template, kein Wix.',
  },
  {
    icon: Users,
    title: 'Persönlicher Ansprechpartner',
    desc: 'Du arbeitest direkt mit dem Gründer – kein Callcenter, kein Ticket-System.',
  },
  {
    icon: Shield,
    title: 'DSGVO-konform',
    desc: 'Impressum, Datenschutz, Cookie-Consent – wir kümmern uns um die rechtlichen Basics.',
  },
  {
    icon: TrendingUp,
    title: 'Auf Wachstum optimiert',
    desc: 'SEO, Performance, Conversion – jede Entscheidung zielt auf mehr Kunden und Umsatz.',
  },
]

export default function HomePage() {
  return (
    <>
      <HomeAnimations />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
        <HeroBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          {/* 0€ Risiko Badge */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 animate-fade-in-up"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(139,92,246,0.1))',
              border: '1px solid rgba(0,212,255,0.25)',
              animationDelay: '0.1s',
            }}
          >
            <Sparkles size={14} className="text-cyan-DEFAULT" />
            <span className="text-sm font-semibold text-white">
              0€ Risiko
            </span>
            <span className="text-sm text-[#A0A0A0]">
              – Kostenlose Vorschau vor der Bezahlung
            </span>
          </div>

          <h1 className="font-syne font-800 text-fluid-xl mb-6 max-w-5xl mx-auto leading-[1.05]">
            Wir bauen{' '}
            <span className="gradient-text">Websites,</span>
            <br />
            die verkaufen.
          </h1>

          <p className="text-[#A0A0A0] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Maßgeschneidertes Webdesign für Unternehmen in Wien & Österreich.
            Erst anschauen, dann bezahlen – kein Risiko für dich.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/kontakt"
              className="btn-glow px-8 py-4 text-base font-bold text-black flex items-center gap-2"
            >
              Kostenlose Vorschau anfordern
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/preise"
              className="btn-outline-glow px-8 py-4 text-base"
            >
              Preise ansehen
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-14 pt-10 border-t border-white/5">
            {[
              { icon: CheckCircle, text: 'Kostenlose Vorschau' },
              { icon: BadgeEuro, text: 'Faire Festpreise' },
              { icon: Clock, text: 'Lieferung in Tagen' },
              { icon: Shield, text: 'DSGVO-konform' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <item.icon size={15} className="text-cyan-DEFAULT/70" />
                <span className="text-[#A0A0A0]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#so-funktionierts"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#A0A0A0] hover:text-cyan-DEFAULT transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </a>
      </section>

      {/* ── 0€ Risiko Banner ─────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div
          className="max-w-5xl mx-auto rounded-2xl p-8 md:p-12 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(139,92,246,0.06) 100%)',
            border: '1px solid rgba(0,212,255,0.2)',
          }}
        >
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0,212,255,0.1), transparent 70%)',
            }}
          />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(0,212,255,0.3)',
              }}
            >
              <span className="font-syne text-3xl font-800 gradient-text-static">0€</span>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="font-syne text-2xl md:text-3xl font-800 text-white mb-3">
                Kein Risiko. Erst anschauen, dann zahlen.
              </h2>
              <p className="text-[#A0A0A0] leading-relaxed max-w-2xl">
                Wir erstellen dir eine <span className="text-white font-medium">kostenlose, individuelle Vorschau</span> deiner
                Website. Erst wenn du zufrieden bist und das Design bestätigst, zahlst du.
                Kein Kleingedrucktes, kein Risiko für dich.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="btn-glow px-6 py-3.5 text-sm font-bold text-black flex-shrink-0 flex items-center gap-2"
            >
              Jetzt starten
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── So funktioniert's (3-Schritte-Prozess) ───────────────── */}
      <section id="so-funktionierts" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(139,92,246,0.04), transparent)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-badge mb-4 inline-flex">So funktioniert&apos;s</div>
            <h2 className="font-syne text-fluid-lg font-800 mb-4">
              In 3 Schritten zur{' '}
              <span className="gradient-text">fertigen Website.</span>
            </h2>
            <p className="text-[#A0A0A0] max-w-xl mx-auto">
              Einfach, transparent und ohne Risiko – so arbeiten wir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection line (desktop only) */}
            <div
              className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(0,212,255,0.3), rgba(139,92,246,0.3), rgba(0,212,255,0.3))',
              }}
            />

            {steps.map((step, i) => (
              <div key={i} className="relative text-center group">
                {/* Step number circle */}
                <div className="relative inline-flex mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: step.color === 'cyan'
                        ? 'rgba(0,212,255,0.1)'
                        : 'rgba(139,92,246,0.1)',
                      border: `1px solid ${step.color === 'cyan' ? 'rgba(0,212,255,0.3)' : 'rgba(139,92,246,0.3)'}`,
                    }}
                  >
                    <step.icon
                      size={26}
                      className={step.color === 'cyan' ? 'text-cyan-DEFAULT' : 'text-violet-DEFAULT'}
                    />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center font-syne text-xs font-800 z-20"
                    style={{
                      background: step.color === 'cyan' ? '#00D4FF' : '#8B5CF6',
                      color: '#0A0A0A',
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                <h3 className="font-syne font-700 text-lg text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-badge mb-4 inline-flex">Was wir tun</div>
          <h2 className="font-syne text-fluid-lg font-800 mb-4">
            Alles aus{' '}
            <span className="gradient-text">einer Hand.</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Von der Strategie bis zur fertigen Website – wir begleiten dich durch
            den kompletten Prozess.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const isCyan = service.color === 'cyan'
            const accent = isCyan ? '#00D4FF' : '#8B5CF6'
            const glowBg = isCyan ? 'rgba(0,212,255,0.1)' : 'rgba(139,92,246,0.1)'

            return (
              <div
                key={i}
                className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'var(--surface)',
                  border: `1px solid ${isCyan ? 'rgba(0,212,255,0.15)' : 'rgba(139,92,246,0.15)'}`,
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-8 right-8 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accent}60, transparent)`,
                  }}
                />

                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: glowBg }}
                >
                  <service.icon size={26} style={{ color: accent }} />
                </div>

                <h3 className="font-syne font-700 text-xl text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: `${accent}10`,
                        color: `${accent}CC`,
                        border: `1px solid ${accent}20`,
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <Link
                  href="/services"
                  className="text-sm font-medium flex items-center gap-1 transition-all duration-300 group-hover:gap-2"
                  style={{ color: `${accent}AA` }}
                >
                  Mehr erfahren
                  <ArrowRight size={14} />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Warum Venguard (6er Grid, abwechslungsreiches Layout) ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-badge mb-4 inline-flex">Warum wir</div>
            <h2 className="font-syne text-fluid-lg font-800 mb-4">
              Der Venguard{' '}
              <span className="gradient-text">Unterschied.</span>
            </h2>
            <p className="text-[#A0A0A0] max-w-xl mx-auto">
              Kein Baukasten, kein Großagentur-Overhead. Nur ehrliches Handwerk
              mit modernen Technologien.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {usps.map((usp, i) => (
              <div
                key={i}
                className="group flex items-start gap-4 p-6 rounded-2xl transition-all duration-300 hover:bg-white/[0.03]"
                style={{
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: i % 2 === 0 ? 'rgba(0,212,255,0.08)' : 'rgba(139,92,246,0.08)',
                  }}
                >
                  <usp.icon
                    size={20}
                    className={i % 2 === 0 ? 'text-cyan-DEFAULT' : 'text-violet-DEFAULT'}
                  />
                </div>
                <div>
                  <h3 className="font-syne font-700 text-white text-[0.95rem] mb-1.5">{usp.title}</h3>
                  <p className="text-[#A0A0A0] text-sm leading-relaxed">{usp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Preise Teaser ─────────────────────────────────────────── */}
      <section className="py-24 max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-badge mb-4 inline-flex">Preise</div>
          <h2 className="font-syne text-fluid-lg font-800 mb-4">
            Professionelle Websites{' '}
            <span className="gradient-text">ab 500€.</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Transparente Festpreise – keine versteckten Kosten. Du weißt vorher
            genau, was du bezahlst.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            { name: 'Starter', price: '500', desc: 'Landingpage', color: '#00D4FF' },
            { name: 'Business', price: '1.500', desc: 'Bis zu 5 Seiten', color: '#00D4FF', featured: true },
            { name: 'Premium', price: '3.000', desc: 'Komplettpaket', color: '#8B5CF6' },
          ].map((pkg) => (
            <div
              key={pkg.name}
              className={`relative p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 ${
                pkg.featured ? 'led-card-featured' : ''
              }`}
              style={
                pkg.featured
                  ? {}
                  : {
                      background: 'var(--surface)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }
              }
            >
              {pkg.featured && (
                <div className="popular-badge mb-3 inline-flex text-[0.65rem]">
                  <Sparkles size={10} className="text-cyan-DEFAULT" />
                  Beliebt
                </div>
              )}
              <h3 className="font-syne font-700 text-white text-lg">{pkg.name}</h3>
              <p className="text-[#A0A0A0] text-xs mb-3">{pkg.desc}</p>
              <p className="font-syne text-3xl font-800 mb-1" style={{ color: pkg.color }}>
                ab {pkg.price}€
              </p>
              <p className="text-[#606060] text-xs mb-5">einmalig, exkl. MwSt.</p>
              <Link
                href="/preise"
                className="text-sm font-medium flex items-center justify-center gap-1 transition-colors"
                style={{ color: `${pkg.color}AA` }}
              >
                Details ansehen
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div
          className="max-w-4xl mx-auto rounded-2xl p-12 md:p-16 text-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(139,92,246,0.06) 100%)',
            border: '1px solid rgba(0,212,255,0.15)',
          }}
        >
          {/* Glow blobs */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(0,212,255,0.12) 0%, transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <div className="section-badge mb-6 inline-flex">Bereit für den nächsten Schritt?</div>
            <h2 className="font-syne text-fluid-lg font-800 mb-4">
              Bereit für deine neue{' '}
              <span className="gradient-text">Website?</span>
            </h2>
            <p className="text-[#A0A0A0] text-lg max-w-xl mx-auto mb-4">
              Fordere jetzt deine kostenlose Vorschau an. Kein Risiko,
              keine Verpflichtung – erst zahlen, wenn du zufrieden bist.
            </p>
            <p className="text-[#606060] text-sm mb-10">
              Antwort innerhalb von 24 Stunden · Unverbindlich · 0€ Vorabkosten
            </p>
            <Link
              href="/kontakt"
              className="btn-glow inline-flex items-center gap-2 px-10 py-4 text-base font-bold text-black"
            >
              Kostenlose Vorschau anfordern
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
