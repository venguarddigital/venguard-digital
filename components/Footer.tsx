import Link from 'next/link'
import { Instagram, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'Webdesign', href: '/services' },
    { label: 'Branding', href: '/services' },
    { label: 'Social Media', href: '/services' },
  ],
  Unternehmen: [
    { label: 'Über uns', href: '/ueber-uns' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Preise', href: '/preise' },
    { label: 'Blog', href: '/blog' },
    { label: 'Kontakt', href: '/kontakt' },
  ],
  Rechtliches: [
    { label: 'Impressum', href: '/impressum' },
    { label: 'Datenschutz', href: '/datenschutz' },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 mt-24">
      {/* Top glow line */}
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span
                className="font-syne text-2xl font-800 tracking-wider text-white"
                style={{ fontWeight: 800, letterSpacing: '0.15em' }}
              >
                <span className="gradient-text-static">V</span>ENGUARD
              </span>
              <span
                className="block text-[0.55rem] tracking-[0.35em] text-[#A0A0A0] uppercase"
                style={{ marginTop: '-2px' }}
              >
                Digital
              </span>
            </Link>
            <p className="text-[#A0A0A0] text-sm leading-relaxed max-w-xs mb-6">
              Wir bauen Websites, die verkaufen. Moderne Webpräsenzen für
              Unternehmen, die wachsen wollen.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#A0A0A0] mb-2">
              <Mail size={14} className="text-cyan-DEFAULT/60" />
              <a
                href="mailto:office@venguarddigital.com"
                className="hover:text-cyan-DEFAULT transition-colors"
              >
                office@venguarddigital.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#A0A0A0]">
              <MapPin size={14} className="text-cyan-DEFAULT/60" />
              <span>Wien, Österreich</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-syne font-600 text-white text-sm mb-4 tracking-wide">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#A0A0A0] text-sm hover:text-cyan-DEFAULT transition-colors hover-glow"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="glow-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#A0A0A0] text-sm">
            © 2026 Venguard Digital. Alle Rechte vorbehalten.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/venguard.digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-[#A0A0A0] hover:text-cyan-DEFAULT hover:border-cyan-DEFAULT/30 hover:bg-cyan-DEFAULT/5 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
