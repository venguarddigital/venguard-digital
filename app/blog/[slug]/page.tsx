import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react'
import { notFound } from 'next/navigation'

const posts: Record<
  string,
  {
    title: string
    description: string
    date: string
    readTime: string
    category: string
    content: { type: 'p' | 'h2' | 'h3' | 'ul'; text: string | string[] }[]
  }
> = {
  'was-kostet-eine-website': {
    title: 'Was kostet eine Website in Österreich 2026?',
    description:
      'Von 500€ bis 20.000€+ – wir erklären, welche Faktoren den Preis beeinflussen und was du für dein Budget erwarten kannst.',
    date: '28. März 2026',
    readTime: '6 Min.',
    category: 'Webdesign',
    content: [
      {
        type: 'p',
        text: 'Eine der häufigsten Fragen, die wir hören: "Was kostet eine Website?" Die ehrliche Antwort: Es kommt drauf an. Aber wir machen es dir einfach – hier ist eine realistische Übersicht der Preise in Österreich.',
      },
      { type: 'h2', text: 'Die kurze Antwort' },
      {
        type: 'p',
        text: 'Für eine professionelle, moderne Website solltest du mit 500€ bis 5.000€ rechnen. Große E-Commerce-Shops oder komplexe Web-Apps können auch 10.000€+ kosten. Baukästen wie Wix sind "gratis", sehen aber auch so aus.',
      },
      { type: 'h2', text: 'Was beeinflusst den Preis?' },
      { type: 'h3', text: '1. Umfang der Website' },
      {
        type: 'p',
        text: 'Eine einfache Landingpage (1 Seite) kostet natürlich weniger als eine Website mit 10+ Unterseiten, Blog, Kontaktformular und CMS. Bei Venguard Digital starten Landingpages ab 500€, Business-Websites ab 1.500€.',
      },
      { type: 'h3', text: '2. Design-Qualität' },
      {
        type: 'p',
        text: 'Template vs. Custom Design macht einen riesigen Unterschied. Ein WordPress-Template für 50€ sieht generisch aus. Ein individuelles Design, das zu deiner Marke passt und Besucher in Kunden verwandelt, kostet mehr – bringt aber auch mehr.',
      },
      { type: 'h3', text: '3. Technologie' },
      {
        type: 'p',
        text: 'WordPress, Wix, Squarespace, oder moderne Frameworks wie Next.js – jede Technologie hat ihre Vor- und Nachteile. Wir setzen auf Next.js, weil es die schnellsten Websites liefert und am besten in Google rankt.',
      },
      { type: 'h3', text: '4. Zusatzfunktionen' },
      {
        type: 'ul',
        text: [
          'SEO-Optimierung: +200–500€',
          'CMS-Integration (Inhalte selbst bearbeiten): +300–800€',
          'Mehrsprachigkeit: +500–1.000€',
          'E-Commerce / Online-Shop: +2.000–5.000€',
          'Branding (Logo, Farben, etc.): +300–1.500€',
        ],
      },
      { type: 'h2', text: 'Preisübersicht: Was bekommst du für dein Budget?' },
      {
        type: 'ul',
        text: [
          '500–1.000€: Professionelle Landingpage, responsiv, SEO-Grundoptimierung',
          '1.500–3.000€: Business-Website mit 3-5 Seiten, CMS, Kontaktformular, SEO',
          '3.000–5.000€: Premium-Website mit Branding, Animationen, Blog, erweiterte Funktionen',
          '5.000€+: E-Commerce, Web-Apps, komplexe individuelle Lösungen',
        ],
      },
      { type: 'h2', text: 'Unser Tipp: Erst anschauen, dann zahlen' },
      {
        type: 'p',
        text: 'Bei Venguard Digital erstellen wir dir eine kostenlose Vorschau deiner Website – bevor du einen Cent zahlst. So siehst du genau, was du bekommst, und gehst kein Risiko ein. Klingt fair? Dann schick uns einfach eine Anfrage.',
      },
    ],
  },
  'webdesign-fuer-kleine-unternehmen': {
    title: 'Webdesign für kleine Unternehmen: Was wirklich zählt',
    description:
      'Die 5 wichtigsten Dinge, die eine Website für KMUs braucht – und welche Fehler du vermeiden solltest.',
    date: '28. März 2026',
    readTime: '5 Min.',
    category: 'Tipps',
    content: [
      {
        type: 'p',
        text: 'Als kleines Unternehmen hast du weder die Zeit noch das Budget einer Großagentur. Aber das heißt nicht, dass deine Website nicht professionell sein kann. Hier sind die 5 Dinge, die wirklich zählen.',
      },
      { type: 'h2', text: '1. Ladegeschwindigkeit – schneller als 3 Sekunden' },
      {
        type: 'p',
        text: '53% der Besucher verlassen eine Website, wenn sie länger als 3 Sekunden zum Laden braucht. Das ist keine Statistik zum Ignorieren. Eine langsame Website kostet dich buchstäblich Kunden. Moderne Technologien wie Next.js liefern Ladezeiten unter 1 Sekunde – ohne Kompromisse beim Design.',
      },
      { type: 'h2', text: '2. Mobile First – 60%+ deiner Besucher sind am Handy' },
      {
        type: 'p',
        text: 'In Österreich surfen über 60% der Nutzer mobil. Wenn deine Website auf dem Handy schlecht aussieht oder schwer zu bedienen ist, verlierst du die Mehrheit deiner potenziellen Kunden. Jede Website sollte zuerst für Mobile designt werden.',
      },
      { type: 'h2', text: '3. Klare Handlungsaufforderung (CTA)' },
      {
        type: 'p',
        text: 'Was soll ein Besucher auf deiner Website tun? Anrufen? Ein Formular ausfüllen? Einen Termin buchen? Diese Aktion muss innerhalb von 5 Sekunden klar erkennbar sein. Ein prominenter Button in einer Kontrastfarbe, der sofort ins Auge springt.',
      },
      { type: 'h2', text: '4. Vertrauen aufbauen – in 10 Sekunden' },
      {
        type: 'p',
        text: 'Besucher entscheiden in Sekunden, ob sie dir vertrauen. Was hilft:',
      },
      {
        type: 'ul',
        text: [
          'Echte Fotos (keine Stock-Bilder)',
          'Kundenbewertungen und Testimonials',
          'Zertifizierungen und Auszeichnungen',
          'Klare Kontaktdaten (Telefon, Adresse)',
          'Professionelles, modernes Design',
        ],
      },
      { type: 'h2', text: '5. SEO – gefunden werden bei Google' },
      {
        type: 'p',
        text: 'Die schönste Website bringt nichts, wenn sie niemand findet. SEO-Grundlagen wie Meta-Tags, schnelle Ladezeiten, saubere URL-Struktur und lokale Optimierung (Google Business Profil) sind das Minimum. Damit erscheinst du bei Suchanfragen wie "Friseur Wien" oder "Rechtsanwalt 1150 Wien".',
      },
      { type: 'h2', text: 'Fazit: Weniger ist mehr' },
      {
        type: 'p',
        text: 'Du brauchst keine Website mit 20 Seiten und Parallax-Scrolling. Du brauchst eine Website, die schnell lädt, auf dem Handy funktioniert, Vertrauen aufbaut und den Besucher zur Handlung bewegt. Das ist alles. Und genau das machen wir bei Venguard Digital – ab 500€, ohne Risiko.',
      },
    ],
  },
  'warum-kein-wordpress': {
    title: 'Warum wir kein WordPress verwenden (und was wir stattdessen nutzen)',
    description:
      'WordPress hat 43% Marktanteil – aber ist es die beste Wahl? Wir erklären, warum wir auf Next.js setzen.',
    date: '28. März 2026',
    readTime: '4 Min.',
    category: 'Technologie',
    content: [
      {
        type: 'p',
        text: 'WordPress betreibt 43% aller Websites weltweit. Es ist das beliebteste CMS der Welt. Und trotzdem verwenden wir es nicht. Hier ist warum – und was wir stattdessen nutzen.',
      },
      { type: 'h2', text: 'Die Probleme mit WordPress' },
      { type: 'h3', text: 'Performance' },
      {
        type: 'p',
        text: 'WordPress lädt für jede Seite eine komplette PHP-Anfrage an den Server. Dazu kommen dutzende Plugins, die jeweils eigene CSS- und JavaScript-Dateien laden. Das Ergebnis: langsame Ladezeiten von 3-6 Sekunden, selbst mit Caching. Für Google und für Besucher ist das zu langsam.',
      },
      { type: 'h3', text: 'Sicherheit' },
      {
        type: 'p',
        text: 'WordPress ist das häufigste Ziel für Hacker – eben weil es so weit verbreitet ist. Veraltete Plugins sind das häufigste Einfallstor. Du musst regelmäßig Updates fahren, Security-Plugins pflegen und Backups machen. Das kostet Zeit und Nerven.',
      },
      { type: 'h3', text: 'Wartung' },
      {
        type: 'p',
        text: 'WordPress, Themes und Plugins brauchen regelmäßige Updates. Nach einem Update kann es passieren, dass Plugins nicht mehr kompatibel sind und die Seite kaputt geht. Für kleine Unternehmer ohne IT-Abteilung ist das ein echtes Problem.',
      },
      { type: 'h2', text: 'Unsere Alternative: Next.js' },
      {
        type: 'p',
        text: 'Wir bauen Websites mit Next.js – einem modernen React-Framework, das von Vercel entwickelt wird und von Unternehmen wie Netflix, Nike und TikTok eingesetzt wird.',
      },
      { type: 'h3', text: 'Die Vorteile' },
      {
        type: 'ul',
        text: [
          'Ladezeit unter 1 Sekunde (statisch generierte Seiten)',
          'Keine Datenbank = keine SQL-Injection-Angriffe',
          'Keine Plugin-Updates nötig',
          'Perfekte Lighthouse-Scores (SEO, Performance, Accessibility)',
          'Hosting auf Vercel: global, schnell, kostenlos für kleine Seiten',
          'Modernes Entwickler-Erlebnis = schnellere Umsetzung',
        ],
      },
      { type: 'h2', text: '"Aber ich will meine Texte selbst ändern können"' },
      {
        type: 'p',
        text: 'Verständlich – und kein Problem. Wir können ein Headless CMS wie Sanity anbinden. Damit hast du eine benutzerfreundliche Oberfläche zum Bearbeiten deiner Inhalte, ohne die Nachteile von WordPress. Das Beste aus beiden Welten.',
      },
      { type: 'h2', text: 'Wann WordPress trotzdem Sinn macht' },
      {
        type: 'p',
        text: 'Fairerweise: Für große Blogs mit hunderten Autoren oder komplexe E-Commerce-Setups mit WooCommerce kann WordPress immer noch die richtige Wahl sein. Aber für 90% der kleinen Unternehmen und Startups ist Next.js die bessere, schnellere und sicherere Option.',
      },
      { type: 'h2', text: 'Fazit' },
      {
        type: 'p',
        text: 'WordPress ist nicht schlecht – es ist nur nicht mehr die beste Wahl für die meisten modernen Websites. Next.js liefert schnellere, sicherere und wartungsfreiere Ergebnisse. Und genau das wollen unsere Kunden.',
      },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = posts[params.slug]
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug]
  if (!post) notFound()

  return (
    <>
      <article className="pt-32 pb-24 max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#A0A0A0] hover:text-cyan-DEFAULT transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Zurück zum Blog
        </Link>

        <div className="section-badge mb-6 inline-flex">{post.category}</div>
        <h1 className="font-syne text-fluid-md font-800 text-white mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-[#606060] text-sm mb-12">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {post.readTime}
          </span>
        </div>

        <div className="space-y-6">
          {post.content.map((block, i) => {
            if (block.type === 'h2') {
              return (
                <h2
                  key={i}
                  className="font-syne text-xl font-700 text-white mt-10 mb-2"
                >
                  {block.text as string}
                </h2>
              )
            }
            if (block.type === 'h3') {
              return (
                <h3
                  key={i}
                  className="font-syne text-lg font-700 text-white mt-6 mb-1"
                >
                  {block.text as string}
                </h3>
              )
            }
            if (block.type === 'ul') {
              return (
                <ul key={i} className="list-disc list-inside space-y-2 text-[#A0A0A0] text-sm leading-relaxed ml-2">
                  {(block.text as string[]).map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={i} className="text-[#A0A0A0] leading-relaxed">
                {block.text as string}
              </p>
            )
          })}
        </div>

        {/* CTA */}
        <div
          className="mt-16 rounded-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06))',
            border: '1px solid rgba(0,212,255,0.15)',
          }}
        >
          <h3 className="font-syne text-xl font-800 text-white mb-3">
            Bereit für deine neue Website?
          </h3>
          <p className="text-[#A0A0A0] text-sm mb-6">
            Kostenlose Vorschau – erst anschauen, dann bezahlen.
          </p>
          <Link
            href="/kontakt"
            className="btn-glow inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-black"
          >
            Jetzt Vorschau anfordern
            <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    </>
  )
}
