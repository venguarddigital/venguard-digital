import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum von Venguard Digital – Webdesign & Branding Agentur Wien.',
}

export default function ImpressumPage() {
  return (
    <section className="pt-32 pb-24 max-w-3xl mx-auto px-6">
      <div className="section-badge mb-6 inline-flex">Rechtliches</div>
      <h1 className="font-syne text-fluid-md font-800 mb-12 text-white">
        Impressum
      </h1>

      <div className="space-y-8 text-[#A0A0A0] text-sm leading-relaxed">
        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">
            Angaben gemäß § 5 ECG
          </h2>
          <div className="space-y-1">
            <p className="text-white font-medium">Venguard Digital</p>
            <p>Berat Yigit</p>
            <p>Rauchfangkehrergasse 10</p>
            <p>1150 Wien, Österreich</p>
          </div>
        </section>

        <div className="glow-divider" />

        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">Kontakt</h2>
          <div className="space-y-1">
            <p>
              E-Mail:{' '}
              <a
                href="mailto:office@venguarddigital.com"
                className="text-cyan-DEFAULT hover:underline"
              >
                office@venguarddigital.com
              </a>
            </p>
            <p>Tel.: <a href="tel:+4306608629162" className="text-cyan-DEFAULT hover:underline">0660 862 9162</a></p>
          </div>
        </section>

        <div className="glow-divider" />

        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">
            Unternehmensgegenstand
          </h2>
          <p>
            Webdesign, Webentwicklung, Branding, Corporate Identity Design und
            Social Media Marketing.
          </p>
        </section>

        <div className="glow-divider" />

        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">
            Haftung für Inhalte
          </h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 ECG für eigene Inhalte auf
            diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis
            10 ECG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte
            oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
            forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>
        </section>

        <div className="glow-divider" />

        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">
            Haftung für Links
          </h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte
            wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch
            keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
            jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>
        </section>

        <div className="glow-divider" />

        <section>
          <h2 className="font-syne font-700 text-white text-base mb-3">
            Urheberrecht
          </h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
            unterliegen dem österreichischen Urheberrecht. Die Vervielfältigung, Bearbeitung,
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
            bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </section>
      </div>
    </section>
  )
}
