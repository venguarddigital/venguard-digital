import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog – Webdesign Tipps & Insights',
  description:
    'Webdesign-Tipps, Branding-Insights und Marketing-Wissen für Unternehmer in Wien und Österreich. Von Venguard Digital.',
}

const posts = [
  {
    slug: 'was-kostet-eine-website',
    title: 'Was kostet eine Website in Österreich 2026?',
    excerpt:
      'Von 500€ bis 20.000€+ – wir erklären, welche Faktoren den Preis beeinflussen und was du für dein Budget erwarten kannst.',
    date: '28. März 2026',
    readTime: '6 Min.',
    category: 'Webdesign',
    color: 'cyan' as const,
  },
  {
    slug: 'webdesign-fuer-kleine-unternehmen',
    title: 'Webdesign für kleine Unternehmen: Was wirklich zählt',
    excerpt:
      'Die 5 wichtigsten Dinge, die eine Website für KMUs braucht – und welche Fehler du vermeiden solltest.',
    date: '28. März 2026',
    readTime: '5 Min.',
    category: 'Tipps',
    color: 'violet' as const,
  },
  {
    slug: 'warum-kein-wordpress',
    title: 'Warum wir kein WordPress verwenden (und was wir stattdessen nutzen)',
    excerpt:
      'WordPress hat 43% Marktanteil – aber ist es die beste Wahl? Wir erklären, warum wir auf Next.js setzen.',
    date: '28. März 2026',
    readTime: '4 Min.',
    category: 'Technologie',
    color: 'cyan' as const,
  },
]

export default function BlogPage() {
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
          <div className="section-badge mb-6 inline-flex">Blog</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-6">
            Wissen &{' '}
            <span className="gradient-text">Insights.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Tipps, Insights und Guides rund um Webdesign, Branding und
            digitales Marketing für Unternehmer in Österreich.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-6">
          {posts.map((post) => {
            const isCyan = post.color === 'cyan'
            const accent = isCyan ? '#00D4FF' : '#8B5CF6'

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'var(--surface)',
                  border: `1px solid ${isCyan ? 'rgba(0,212,255,0.1)' : 'rgba(139,92,246,0.1)'}`,
                }}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      background: `${accent}15`,
                      color: accent,
                      border: `1px solid ${accent}30`,
                    }}
                  >
                    {post.category}
                  </span>
                  <div className="flex items-center gap-4 text-[#606060] text-xs">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="font-syne text-xl md:text-2xl font-800 text-white mb-3 group-hover:text-cyan-DEFAULT transition-colors">
                  {post.title}
                </h2>
                <p className="text-[#A0A0A0] text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <span
                  className="text-sm font-medium flex items-center gap-1 transition-all duration-300 group-hover:gap-2"
                  style={{ color: `${accent}AA` }}
                >
                  Weiterlesen
                  <ArrowRight size={14} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
