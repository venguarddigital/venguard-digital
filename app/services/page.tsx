import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Globe, Palette, Share2, Code, Search, Layers, Camera, BookOpen, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services – Webdesign, Branding & Social Media',
  description:
    'Entdecke unsere Dienstleistungen: professionelles Webdesign mit Next.js, Branding & Corporate Identity, Social Media Management für Unternehmen in Wien.',
}

const webFeatures = [
  'Custom Webdesign (keine Templates)',
  'Responsive für alle Geräte',
  'Next.js & React für Top-Performance',
  'CMS-Integration (Sanity, WordPress)',
  'SEO-Grundoptimierung inkl.',
  'Lighthouse Score 90+',
  'SSL & Sicherheitssetup',
  'Google Analytics / Tracking',
]

const brandingFeatures = [
  'Logo-Design & Varianten',
  'Farbpalette & Typografie',
  'Brand Guidelines Dokument',
  'Visitenkarten-Design',
  'Briefpapier & Stempel',
  'Social Media Templates',
  'Icon-Set & Grafiken',
  'Konsistente Markenidentität',
]

const socialFeatures = [
  'Content-Strategie & Redaktionsplan',
  'Professionelle Post-Grafiken',
  'Instagram & LinkedIn Betreuung',
  'Community Management',
  'Stories & Reels Vorlagen',
  'Monatliches Reporting',
  'Hashtag-Strategie',
  'Zielgruppen-Analyse',
]

const techStack = [
  { name: 'Next.js', color: 'text-white' },
  { name: 'React', color: 'text-cyan-DEFAULT' },
  { name: 'TypeScript', color: 'text-blue-400' },
  { name: 'Tailwind', color: 'text-teal-400' },
  { name: 'Framer Motion', color: 'text-violet-DEFAULT' },
  { name: 'WordPress', color: 'text-sky-400' },
  { name: 'Figma', color: 'text-pink-400' },
  { name: 'Sanity CMS', color: 'text-orange-400' },
]

function ServiceSection({
  icon: Icon,
  badge,
  title,
  subtitle,
  description,
  features,
  accentColor,
  glowColor,
  illustration,
  reversed = false,
}: {
  icon: React.ElementType
  badge: string
  title: string
  subtitle: string
  description: string
  features: string[]
  accentColor: string
  glowColor: string
  illustration: React.ReactNode
  reversed?: boolean
}) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at ${reversed ? '70%' : '30%'} 50%, ${glowColor} 0%, transparent 100%)`,
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`grid lg:grid-cols-2 gap-16 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}
        >
          <div className={reversed ? 'lg:order-2' : ''}>
            <div className="section-badge mb-6 inline-flex">{badge}</div>
            <h2 className="font-syne text-fluid-md font-800 mb-2 text-white">
              {title}
            </h2>
            <p className="text-xl font-medium mb-6" style={{ color: accentColor }}>
              {subtitle}
            </p>
            <p className="text-[#A0A0A0] leading-relaxed mb-8">{description}</p>

            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${accentColor}20`, color: accentColor }}
                  >
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span className="text-[#D0D0D0] text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/kontakt"
              className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-black"
            >
              Jetzt anfragen
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className={reversed ? 'lg:order-1' : ''}>
            {illustration}
          </div>
        </div>
      </div>
    </section>
  )
}

function WebIllustration() {
  return (
    <div className="relative">
      <div className="led-card p-0 overflow-hidden">
        {/* Browser chrome */}
        <div
          className="px-4 py-3 flex items-center gap-2 border-b"
          style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <div
            className="flex-1 mx-4 rounded-full px-3 py-1 text-xs text-[#A0A0A0]"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            venguarddigital.com
          </div>
          <Code size={14} className="text-[#A0A0A0]" />
        </div>
        {/* Mock website content */}
        <div className="p-6 space-y-4">
          <div className="h-4 rounded-full w-3/4" style={{ background: 'rgba(0,212,255,0.2)' }} />
          <div className="h-3 rounded-full w-full" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div className="h-3 rounded-full w-5/6" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div className="h-3 rounded-full w-4/6" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div className="flex gap-3 mt-6">
            <div
              className="h-9 w-28 rounded-lg"
              style={{ background: 'linear-gradient(135deg, #00D4FF, #0099bb)' }}
            />
            <div
              className="h-9 w-28 rounded-lg border"
              style={{ borderColor: 'rgba(0,212,255,0.3)' }}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-lg aspect-video"
                style={{
                  background: `linear-gradient(135deg, rgba(0,212,255,${0.1 + i * 0.05}), rgba(139,92,246,${0.1 + i * 0.05}))`,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Floating elements */}
      <div
        className="absolute -top-4 -right-4 rounded-xl p-3 text-xs font-semibold flex items-center gap-2"
        style={{
          background: 'rgba(0,212,255,0.1)',
          border: '1px solid rgba(0,212,255,0.2)',
          backdropFilter: 'blur(10px)',
          animation: 'float 5s ease-in-out infinite',
        }}
      >
        <Search size={12} className="text-cyan-DEFAULT" />
        <span className="text-cyan-DEFAULT">SEO Ready</span>
      </div>
      <div
        className="absolute -bottom-4 -left-4 rounded-xl p-3 text-xs font-semibold flex items-center gap-2"
        style={{
          background: 'rgba(139,92,246,0.1)',
          border: '1px solid rgba(139,92,246,0.2)',
          backdropFilter: 'blur(10px)',
          animation: 'float 7s ease-in-out infinite reverse',
        }}
      >
        <TrendingUp size={12} className="text-violet-DEFAULT" />
        <span className="text-violet-DEFAULT">Lighthouse 99</span>
      </div>
    </div>
  )
}

function BrandingIllustration() {
  return (
    <div className="relative grid grid-cols-2 gap-4">
      {/* Logo card */}
      <div
        className="col-span-2 rounded-2xl p-8 flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(0,212,255,0.05))',
          border: '1px solid rgba(139,92,246,0.2)',
          minHeight: 140,
        }}
      >
        <span
          className="font-syne text-4xl font-800 tracking-widest"
          style={{
            background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          BRAND
        </span>
      </div>
      {/* Color palette */}
      <div
        className="rounded-2xl p-5"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p className="text-[#A0A0A0] text-xs mb-3">Farbpalette</p>
        <div className="flex gap-2">
          {['#00D4FF', '#8B5CF6', '#FFFFFF', '#111111'].map((c) => (
            <div
              key={c}
              className="w-8 h-8 rounded-full"
              style={{ background: c, border: '2px solid rgba(255,255,255,0.1)' }}
            />
          ))}
        </div>
      </div>
      {/* Typography */}
      <div
        className="rounded-2xl p-5"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p className="text-[#A0A0A0] text-xs mb-2">Typografie</p>
        <p className="font-syne text-lg font-700 text-white leading-tight">Aa</p>
        <p className="font-jakarta text-sm text-[#A0A0A0]">Syne Bold</p>
      </div>
      <div
        className="col-span-2 rounded-2xl p-5 flex items-center gap-4"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <Layers size={20} className="text-violet-DEFAULT" />
        <div>
          <p className="text-white text-sm font-semibold">Brand Guidelines</p>
          <p className="text-[#A0A0A0] text-xs">Vollständiges Markenhandbuch</p>
        </div>
        <BookOpen size={14} className="text-[#A0A0A0] ml-auto" />
      </div>
    </div>
  )
}

function SocialIllustration() {
  const posts = [
    { bg: 'rgba(0,212,255,0.15)', likes: '234', views: '1.2K' },
    { bg: 'rgba(139,92,246,0.15)', likes: '189', views: '890' },
    { bg: 'rgba(0,212,255,0.1)', likes: '312', views: '2.1K' },
    { bg: 'rgba(139,92,246,0.1)', likes: '145', views: '670' },
  ]
  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-3">
        {posts.map((post, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden aspect-square relative"
            style={{ background: post.bg, border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <Camera
              size={24}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20"
            />
            <div
              className="absolute bottom-0 left-0 right-0 px-3 py-2 flex justify-between text-xs"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
            >
              <span className="text-white/70">❤ {post.likes}</span>
              <span className="text-white/70">👁 {post.views}</span>
            </div>
          </div>
        ))}
      </div>
      <div
        className="absolute -top-3 -right-3 rounded-xl px-4 py-2.5 text-xs font-semibold"
        style={{
          background: 'rgba(0,212,255,0.1)',
          border: '1px solid rgba(0,212,255,0.25)',
          backdropFilter: 'blur(10px)',
          animation: 'float 4s ease-in-out infinite',
        }}
      >
        <span className="text-cyan-DEFAULT">+127% Reichweite</span>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 grid-bg opacity-30 pointer-events-none"
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="section-badge mb-6 inline-flex">Services</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-6">
            Unsere{' '}
            <span className="gradient-text">Dienstleistungen.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Wir decken alles ab, was du für eine starke digitale Präsenz brauchst –
            von der Website bis zur Social-Media-Strategie.
          </p>
        </div>
      </section>

      <div className="glow-divider" />

      {/* Service 1: Webdesign */}
      <ServiceSection
        icon={Globe}
        badge="01 / Webdesign"
        title="Webdesign & Entwicklung"
        subtitle="Websites, die begeistern und konvertieren."
        description="Wir bauen keine einfachen Websites – wir bauen digitale Erlebnisse. Mit den neuesten Technologien wie Next.js und React erstellen wir Websites, die nicht nur beeindruckend aussehen, sondern auch blitzschnell laden, top in Google ranken und deine Besucher in Kunden verwandeln."
        features={webFeatures}
        accentColor="#00D4FF"
        glowColor="rgba(0,212,255,0.06)"
        illustration={<WebIllustration />}
      />

      <div className="glow-divider max-w-7xl mx-auto" />

      {/* Service 2: Branding */}
      <ServiceSection
        icon={Palette}
        badge="02 / Branding"
        title="Branding & Identität"
        subtitle="Deine Marke, unvergesslich."
        description="Eine starke Marke ist mehr als ein Logo. Sie ist die Summe aller Eindrücke, die du hinterlässt. Wir entwickeln eine konsistente visuelle Identität – von Logo und Farben bis zu Visitenkarten und Social-Media-Templates – die dein Unternehmen unverwechselbar macht."
        features={brandingFeatures}
        accentColor="#8B5CF6"
        glowColor="rgba(139,92,246,0.06)"
        illustration={<BrandingIllustration />}
        reversed
      />

      <div className="glow-divider max-w-7xl mx-auto" />

      {/* Service 3: Social Media */}
      <ServiceSection
        icon={Share2}
        badge="03 / Social Media"
        title="Social Media Management"
        subtitle="Mehr Reichweite. Mehr Kunden."
        description="Social Media ist für viele Unternehmen der wichtigste Kanal zur Neukundengewinnung. Wir übernehmen Strategie, Content-Erstellung und Betreuung deiner Kanäle, damit du dich auf dein Business konzentrieren kannst – während deine Online-Präsenz wächst."
        features={socialFeatures}
        accentColor="#00D4FF"
        glowColor="rgba(0,212,255,0.06)"
        illustration={<SocialIllustration />}
      />

      {/* Tech Stack */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-badge mb-4 inline-flex">Technologien</div>
          <h2 className="font-syne text-fluid-md font-800 mb-3">
            Unser{' '}
            <span className="gradient-text">Tech Stack.</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-lg mx-auto text-sm">
            Wir arbeiten mit den besten Tools der Branche für maximale Performance
            und Skalierbarkeit.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech, i) => (
            <div
              key={i}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span className={tech.color}>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div
          className="max-w-2xl mx-auto rounded-2xl p-12"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(139,92,246,0.05))',
            border: '1px solid rgba(0,212,255,0.12)',
          }}
        >
          <h2 className="font-syne text-fluid-md font-800 mb-4">
            Welcher Service passt zu dir?
          </h2>
          <p className="text-[#A0A0A0] mb-8">
            Im kostenlosen Erstgespräch finden wir gemeinsam heraus, was du wirklich
            brauchst.
          </p>
          <Link
            href="/kontakt"
            className="btn-glow inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-black"
          >
            Kostenloses Gespräch buchen
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
