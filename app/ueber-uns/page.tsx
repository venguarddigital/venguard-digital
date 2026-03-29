import type { Metadata } from 'next'
import {
  ArrowRight,
  Rocket,
  Users,
  Zap,
  Heart,
  Sparkles,
  Target,
  Handshake,
  Code2,
  Palette,
  PenTool,
  Globe,
  MessageCircle,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Über uns',
  description:
    'Lerne das Team hinter Venguard Digital kennen – Webdesign, Branding & Social Media Agentur aus Wien.',
}

const values = [
  {
    icon: Zap,
    title: 'Schnell & effizient',
    description:
      'Wir liefern Ergebnisse in Rekordzeit – ohne Kompromisse bei der Qualität.',
    color: 'cyan',
  },
  {
    icon: Heart,
    title: 'Leidenschaft für Design',
    description:
      'Jedes Projekt wird mit Hingabe und Liebe zum Detail umgesetzt.',
    color: 'violet',
  },
  {
    icon: Users,
    title: 'Persönliche Betreuung',
    description:
      'Kein Ticket-System, kein Callcenter. Du arbeitest direkt mit uns.',
    color: 'cyan',
  },
  {
    icon: Rocket,
    title: 'Wachstum im Fokus',
    description:
      'Wir bauen nicht nur Websites – wir bauen digitale Wachstumsmotoren.',
    color: 'violet',
  },
]

const skills = [
  { name: 'Next.js', color: 'cyan' },
  { name: 'React', color: 'cyan' },
  { name: 'TypeScript', color: 'cyan' },
  { name: 'Tailwind CSS', color: 'violet' },
  { name: 'Framer Motion', color: 'violet' },
  { name: 'Figma', color: 'violet' },
  { name: 'Webflow', color: 'cyan' },
  { name: 'WordPress', color: 'cyan' },
  { name: 'Branding', color: 'violet' },
  { name: 'UI/UX Design', color: 'violet' },
]

const network = [
  {
    icon: Code2,
    role: 'Entwicklung',
    desc: 'Frontend & Backend Entwickler für komplexe Web-Applikationen und CMS-Integrationen.',
    color: 'cyan',
  },
  {
    icon: Palette,
    role: 'Design',
    desc: 'UI/UX Designer für einzigartige, nutzerfreundliche Interfaces und Wireframes.',
    color: 'violet',
  },
  {
    icon: PenTool,
    role: 'Branding',
    desc: 'Brand-Strategen und Grafiker für Logos, Corporate Identity und Print-Materialien.',
    color: 'cyan',
  },
  {
    icon: Globe,
    role: 'SEO & Marketing',
    desc: 'SEO-Spezialisten und Content-Strategen für bessere Rankings und mehr Sichtbarkeit.',
    color: 'violet',
  },
]

export default function UeberUnsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="section-badge mb-6 inline-flex">Über uns</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-5">
            Nicht die größte Agentur.{' '}
            <span className="gradient-text">Die richtige.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg leading-relaxed max-w-2xl mx-auto">
            Venguard Digital ist eine junge Digitalagentur aus Wien. Gegründet
            mit dem Ziel, modernen Webauftritt für jeden zugänglich zu machen –
            persönlich, fair und ohne Agentur-Overhead.
          </p>
        </div>
      </section>

      {/* ── Gründer (Hero-Style, groß und prominent) ────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          {/* Foto — groß, links */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              <div
                className="w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden relative z-10"
                style={{
                  border: '2px solid rgba(0,212,255,0.2)',
                  boxShadow: '0 0 40px rgba(0,212,255,0.08)',
                }}
              >
                <Image
                  src="/berat-yigit.jpeg"
                  alt="Berat Yigit – Gründer von Venguard Digital"
                  width={288}
                  height={320}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative elements */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl -z-0"
                style={{
                  border: '1px solid rgba(139,92,246,0.2)',
                }}
              />
              <div
                className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full pointer-events-none -z-10"
                style={{
                  background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)',
                }}
              />
            </div>
          </div>

          {/* Text — rechts */}
          <div className="lg:col-span-3">
            <div className="section-badge mb-4 inline-flex">Gründer</div>
            <h2 className="font-syne text-fluid-md font-800 text-white mb-2">
              Berat Yigit
            </h2>
            <p className="text-cyan-DEFAULT text-sm font-semibold mb-6 tracking-wide">
              Gründer & Creative Director
            </p>
            <div className="space-y-4 text-[#A0A0A0] leading-relaxed">
              <p>
                Ich habe Venguard Digital gegründet, weil ich überzeugt bin: Jedes
                Unternehmen verdient einen professionellen Webauftritt – egal ob
                Startup, Friseursalon oder Anwaltskanzlei. Und das ohne
                Agenturpreise im fünfstelligen Bereich.
              </p>
              <p>
                Bei mir gibt es keinen Projektmanager, der deine Wünsche weiterleitet.
                Du arbeitest <span className="text-white font-medium">direkt mit mir</span> –
                von der ersten Idee bis zum fertigen Launch. Kurze Wege, schnelle
                Entscheidungen, ehrliche Kommunikation.
              </p>
              <p>
                Für größere Projekte greife ich auf ein Netzwerk aus erfahrenen
                Freelancern zurück – handverlesene Spezialisten, mit denen ich
                regelmäßig zusammenarbeite.
              </p>
            </div>

            {/* Quick facts */}
            <div className="flex flex-wrap gap-3 mt-6">
              {[
                { icon: MessageCircle, label: 'Direkter Kontakt' },
                { icon: Sparkles, label: 'Jedes Projekt ein Unikat' },
                { icon: Target, label: 'Ergebnisorientiert' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
                  style={{
                    background: 'rgba(0,212,255,0.06)',
                    border: '1px solid rgba(0,212,255,0.15)',
                    color: '#A0A0A0',
                  }}
                >
                  <item.icon size={13} className="text-cyan-DEFAULT" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="glow-divider max-w-5xl mx-auto" />

      {/* ── So arbeiten wir (statt "Geschichte") ─────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="section-badge mb-6 inline-flex">Arbeitsweise</div>
          <h2 className="font-syne text-fluid-md font-800 text-white mb-4">
            Agentur-Qualität.{' '}
            <span className="gradient-text-static">Freelancer-Nähe.</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-2xl mx-auto">
            Du bekommst das Beste aus beiden Welten: die persönliche Betreuung
            eines Freelancers, kombiniert mit der Kompetenz eines eingespielten
            Netzwerks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Dein Vorteil 1 */}
          <div
            className="p-8 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(0,212,255,0.15)',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)',
              }}
            />
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: 'rgba(0,212,255,0.1)' }}
            >
              <Handshake size={22} className="text-cyan-DEFAULT" />
            </div>
            <h3 className="font-syne font-700 text-white text-lg mb-2">
              Ein Ansprechpartner
            </h3>
            <p className="text-[#A0A0A0] text-sm leading-relaxed">
              Kein Hin-und-Her zwischen Projektmanagern und Designern. Ich bin
              dein einziger Kontakt und kenne dein Projekt in- und auswendig.
              Schnelle Antworten, schnelle Ergebnisse.
            </p>
          </div>

          {/* Dein Vorteil 2 */}
          <div
            className="p-8 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(139,92,246,0.15)',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)',
              }}
            />
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: 'rgba(139,92,246,0.1)' }}
            >
              <Users size={22} className="text-violet-DEFAULT" />
            </div>
            <h3 className="font-syne font-700 text-white text-lg mb-2">
              Experten-Netzwerk bei Bedarf
            </h3>
            <p className="text-[#A0A0A0] text-sm leading-relaxed">
              Für spezialisierte Aufgaben arbeite ich mit handverlesenen
              Freelancern zusammen – Entwickler, SEO-Profis, Texter. So bekommst
              du für jeden Bereich die beste Kompetenz.
            </p>
          </div>
        </div>
      </section>

      <div className="glow-divider max-w-5xl mx-auto" />

      {/* ── Netzwerk / Kompetenzen ───────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(139,92,246,0.03), transparent)',
          }}
        />
        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="section-badge mb-6 inline-flex">Netzwerk</div>
            <h2 className="font-syne text-fluid-md font-800 text-white mb-4">
              Spezialisten für{' '}
              <span className="gradient-text-static">jedes Fachgebiet</span>
            </h2>
            <p className="text-[#A0A0A0] max-w-lg mx-auto">
              Je nach Projektanforderung hole ich die passenden Experten ins Boot.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {network.map((item) => (
              <div
                key={item.role}
                className="group text-center p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  border: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(255,255,255,0.02)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: item.color === 'cyan'
                      ? 'rgba(0,212,255,0.08)'
                      : 'rgba(139,92,246,0.08)',
                    border: `1px solid ${item.color === 'cyan' ? 'rgba(0,212,255,0.15)' : 'rgba(139,92,246,0.15)'}`,
                  }}
                >
                  <item.icon
                    size={24}
                    className={item.color === 'cyan' ? 'text-cyan-DEFAULT' : 'text-violet-DEFAULT'}
                  />
                </div>
                <h3 className="font-syne font-700 text-white text-sm mb-2">
                  {item.role}
                </h3>
                <p className="text-[#A0A0A0] text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-divider max-w-5xl mx-auto" />

      {/* Values */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="section-badge mb-6 inline-flex">Unsere Werte</div>
          <h2 className="font-syne text-fluid-md font-800 text-white">
            Wofür wir <span className="gradient-text-static">stehen</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {values.map((value) => (
            <div
              key={value.title}
              className="group flex items-start gap-4 p-6 rounded-2xl transition-all duration-300 hover:bg-white/[0.03]"
              style={{
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background:
                    value.color === 'cyan'
                      ? 'rgba(0,212,255,0.08)'
                      : 'rgba(139,92,246,0.08)',
                }}
              >
                <value.icon
                  size={20}
                  className={
                    value.color === 'cyan'
                      ? 'text-cyan-DEFAULT'
                      : 'text-violet-DEFAULT'
                  }
                />
              </div>
              <div>
                <h3 className="font-syne font-700 text-white text-[0.95rem] mb-1.5">
                  {value.title}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="glow-divider max-w-5xl mx-auto" />

      {/* Tech Stack / Skills */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="section-badge mb-6 inline-flex">Technologien</div>
          <h2 className="font-syne text-fluid-md font-800 text-white">
            Unsere <span className="gradient-text-static">Tools & Skills</span>
          </h2>
          <p className="text-[#A0A0A0] mt-4 max-w-lg mx-auto">
            Wir arbeiten mit den modernsten Technologien, um dir das beste
            Ergebnis zu liefern.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className="px-5 py-2.5 rounded-full text-sm font-medium"
              style={{
                background:
                  skill.color === 'cyan'
                    ? 'rgba(0,212,255,0.08)'
                    : 'rgba(139,92,246,0.08)',
                border: `1px solid ${
                  skill.color === 'cyan'
                    ? 'rgba(0,212,255,0.2)'
                    : 'rgba(139,92,246,0.2)'
                }`,
                color: skill.color === 'cyan' ? '#00D4FF' : '#8B5CF6',
              }}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pb-24 text-center">
        <div
          className="p-10 md:p-14 rounded-2xl relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06))',
            border: '1px solid rgba(0,212,255,0.15)',
          }}
        >
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(0,212,255,0.06), transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <h2 className="font-syne text-fluid-md font-800 text-white mb-4">
              Bereit für dein{' '}
              <span className="gradient-text-static">nächstes Projekt?</span>
            </h2>
            <p className="text-[#A0A0A0] mb-8 max-w-md mx-auto">
              Lass uns gemeinsam etwas Großartiges schaffen. Kostenlose Vorschau,
              kein Risiko.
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
