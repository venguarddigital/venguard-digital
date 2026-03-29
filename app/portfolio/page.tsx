import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Globe,
  Palette,
  Share2,
  Sparkles,
  CheckCircle,
  Eye,
  Zap,
  ExternalLink,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Portfolio – Unsere Arbeit',
  description:
    'Entdecke unsere Projekte: von Gaming-Legal-Tech bis Unternehmenswebsites. Kostenlose Vorschau für dein Projekt.',
}

const projects = [
  {
    title: 'Lootklage',
    subtitle: 'Legal-Tech Landing Page',
    description:
      'Lead-Generation Website für eine österreichische Anwaltskanzlei, spezialisiert auf Lootbox-Rückforderungen. Dark Gaming-Design mit Partikeleffekten, Tally-Formular-Integration und Airtable-Anbindung.',
    image: '/portfolio-lootklage.png',
    tags: ['Webdesign', 'Landing Page', 'Lead-Gen', 'Legal Tech'],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Tally', 'Airtable'],
    color: 'cyan' as const,
    stats: [
      { label: 'Ladezeit', value: '<1s' },
      { label: 'Mobile Score', value: '97' },
      { label: 'Umsetzung', value: '3 Tage' },
    ],
  },
]

const capabilities = [
  {
    icon: Globe,
    title: 'Landingpages & Websites',
    desc: 'Von der einfachen Onepager-Landingpage bis zur umfangreichen Unternehmenswebsite mit CMS.',
    examples: ['Firmenseiten', 'Praxis-Websites', 'Startup-Landingpages', 'Restaurant-Seiten'],
    color: 'cyan',
  },
  {
    icon: Palette,
    title: 'Branding & Identität',
    desc: 'Komplette visuelle Identität für deinen Markenauftritt – professionell und einzigartig.',
    examples: ['Logo-Design', 'Farbkonzepte', 'Brand Guidelines', 'Visitenkarten'],
    color: 'violet',
  },
  {
    icon: Share2,
    title: 'Social Media',
    desc: 'Content-Strategie und professionelle Grafiken für deine Social-Media-Kanäle.',
    examples: ['Instagram-Posts', 'Story-Templates', 'LinkedIn-Content', 'Content-Planung'],
    color: 'cyan',
  },
]

const industries = [
  'Gastronomie', 'Rechtsanwälte', 'Immobilien', 'Ärzte & Praxen',
  'Handwerk', 'Coaches & Berater', 'Fitness & Wellness', 'Startups',
  'E-Commerce', 'Friseure & Beauty', 'Architekten', 'Fotografen',
]

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="section-badge mb-6 inline-flex">Portfolio</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-6">
            Unsere{' '}
            <span className="gradient-text">Projekte.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Echte Ergebnisse für echte Kunden. Hier siehst du, was wir bisher
            umgesetzt haben – und was wir auch für dich machen können.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        {projects.map((project) => {
          const isCyan = project.color === 'cyan'
          const accent = isCyan ? '#00D4FF' : '#8B5CF6'

          return (
            <div
              key={project.title}
              className="rounded-2xl overflow-hidden mb-12"
              style={{
                background: 'var(--surface)',
                border: `1px solid ${isCyan ? 'rgba(0,212,255,0.15)' : 'rgba(139,92,246,0.15)'}`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} – ${project.subtitle}`}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, var(--surface) 0%, transparent 40%)',
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 -mt-8 relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h3 className="font-syne text-2xl md:text-3xl font-800 text-white">
                    {project.title}
                  </h3>
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      background: `${accent}15`,
                      color: accent,
                      border: `1px solid ${accent}30`,
                    }}
                  >
                    {project.subtitle}
                  </span>
                </div>

                <p className="text-[#A0A0A0] leading-relaxed mb-6 max-w-2xl">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 mb-6">
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-syne text-xl font-800" style={{ color: accent }}>
                        {stat.value}
                      </p>
                      <p className="text-[#A0A0A0] text-xs">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: '#A0A0A0',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tech */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1.5 rounded-full font-medium"
                      style={{
                        background: `${accent}10`,
                        color: `${accent}CC`,
                        border: `1px solid ${accent}20`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* 0€ Vorschau CTA */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div
          className="rounded-2xl p-8 md:p-10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(139,92,246,0.06))',
            border: '1px solid rgba(0,212,255,0.2)',
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0,212,255,0.1), transparent 70%)',
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(0,212,255,0.3)',
              }}
            >
              <Eye size={32} className="text-cyan-DEFAULT" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="font-syne text-2xl font-800 text-white mb-2">
                Dein Design – kostenlos vorab
              </h2>
              <p className="text-[#A0A0A0] text-sm leading-relaxed">
                Statt Fake-Portfolios zeigen wir dir lieber direkt, wie <span className="text-white font-medium">deine</span> Website
                aussehen wird. Schick uns eine kurze Beschreibung und wir erstellen eine
                individuelle Vorschau – komplett kostenlos und unverbindlich.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="btn-glow px-6 py-3.5 text-sm font-bold text-black flex-shrink-0 flex items-center gap-2"
            >
              Vorschau anfordern
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Was wir machen */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <div className="section-badge mb-4 inline-flex">Was wir machen</div>
          <h2 className="font-syne text-fluid-md font-800 mb-4">
            Von der Idee zum{' '}
            <span className="gradient-text-static">fertigen Auftritt</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Hier sind die Bereiche, in denen wir für dich arbeiten können.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map((cap) => {
            const isCyan = cap.color === 'cyan'
            const accent = isCyan ? '#00D4FF' : '#8B5CF6'

            return (
              <div
                key={cap.title}
                className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'var(--surface)',
                  border: `1px solid ${isCyan ? 'rgba(0,212,255,0.15)' : 'rgba(139,92,246,0.15)'}`,
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: isCyan ? 'rgba(0,212,255,0.1)' : 'rgba(139,92,246,0.1)',
                  }}
                >
                  <cap.icon size={26} style={{ color: accent }} />
                </div>

                <h3 className="font-syne font-700 text-xl text-white mb-3">
                  {cap.title}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                  {cap.desc}
                </p>

                <div className="space-y-2">
                  {cap.examples.map((ex) => (
                    <div key={ex} className="flex items-center gap-2">
                      <CheckCircle
                        size={14}
                        style={{ color: `${accent}90` }}
                      />
                      <span className="text-[#B0B0B0] text-sm">{ex}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Branchen */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-badge mb-4 inline-flex">Branchen</div>
            <h2 className="font-syne text-fluid-md font-800 mb-4">
              Für wen wir{' '}
              <span className="gradient-text-static">arbeiten</span>
            </h2>
            <p className="text-[#A0A0A0] max-w-lg mx-auto">
              Egal ob Arztpraxis, Restaurant oder Tech-Startup – wir passen
              Design und Strategie an deine Branche an.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry, i) => (
              <span
                key={industry}
                className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: i % 2 === 0 ? 'rgba(0,212,255,0.06)' : 'rgba(139,92,246,0.06)',
                  border: `1px solid ${i % 2 === 0 ? 'rgba(0,212,255,0.15)' : 'rgba(139,92,246,0.15)'}`,
                  color: i % 2 === 0 ? '#00D4FF' : '#8B5CF6',
                }}
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <div
          className="max-w-3xl mx-auto rounded-2xl p-10 md:p-14 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06))',
            border: '1px solid rgba(0,212,255,0.15)',
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(0,212,255,0.1), transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <h2 className="font-syne text-fluid-md font-800 mb-4">
              Bereit für dein{' '}
              <span className="gradient-text-static">Projekt?</span>
            </h2>
            <p className="text-[#A0A0A0] mb-4 max-w-lg mx-auto">
              Fordere jetzt deine kostenlose Vorschau an. Kein Risiko,
              keine Verpflichtung.
            </p>
            <p className="text-[#606060] text-sm mb-8">
              Antwort innerhalb von 24 Stunden
            </p>
            <Link
              href="/kontakt"
              className="btn-glow inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-black"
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
