import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Datenschutz',
  description: 'Datenschutzerklärung von Venguard Digital gemäß DSGVO.',
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-syne font-700 text-white text-base mb-3">{title}</h2>
      <div className="space-y-3 text-[#A0A0A0] text-sm leading-relaxed">{children}</div>
    </section>
  )
}

export default function DatenschutzPage() {
  return (
    <section className="pt-32 pb-24 max-w-3xl mx-auto px-6">
      <div className="section-badge mb-6 inline-flex">Rechtliches</div>
      <h1 className="font-syne text-fluid-md font-800 mb-2 text-white">
        Datenschutzerklärung
      </h1>
      <p className="text-[#A0A0A0] text-sm mb-12">Stand: März 2026</p>

      <div className="space-y-8">
        <Section title="1. Verantwortlicher">
          <p>
            Verantwortlicher im Sinne der DSGVO ist: Venguard Digital, Rauchfangkehrergasse 10,
            1150 Wien, Österreich. E-Mail:{' '}
            <a href="mailto:office@venguarddigital.com" className="text-cyan-DEFAULT hover:underline">
              office@venguarddigital.com
            </a>
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="2. Erhebung und Verarbeitung personenbezogener Daten">
          <p>
            Wir erheben personenbezogene Daten nur, wenn du uns diese freiwillig übermittelst
            – zum Beispiel über das Kontaktformular. Dabei werden folgende Daten erfasst:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Name</li>
            <li>E-Mail-Adresse</li>
            <li>Telefonnummer (optional)</li>
            <li>Projektbeschreibung</li>
          </ul>
          <p>
            Diese Daten werden ausschließlich zur Bearbeitung deiner Anfrage und zur
            Kontaktaufnahme verwendet.
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="3. Rechtsgrundlage der Verarbeitung">
          <p>
            Die Verarbeitung der über das Kontaktformular übermittelten Daten erfolgt
            auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) sowie
            Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung
            von Kundenanfragen).
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="4. Cookies und Tracking">
          <p>
            Diese Website verwendet ausschließlich technisch notwendige Cookies, die
            für den Betrieb der Website erforderlich sind. Wir setzen keine
            Tracking- oder Analyse-Cookies ein. Es werden keine Daten an
            Drittanbieter wie Google Analytics übermittelt.
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="5. Speicherdauer">
          <p>
            Deine Daten werden nur so lange gespeichert, wie es für die Erfüllung des
            jeweiligen Zwecks erforderlich ist oder gesetzliche Aufbewahrungspflichten
            dies verlangen. Nach Zweckerfüllung werden die Daten gelöscht.
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="6. Deine Rechte">
          <p>Du hast folgende Rechte bezüglich deiner personenbezogenen Daten:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
            <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
            <li>Recht auf Löschung (Art. 17 DSGVO)</li>
            <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
          </ul>
          <p>
            Zur Ausübung dieser Rechte wende dich an:{' '}
            <a href="mailto:office@venguarddigital.com" className="text-cyan-DEFAULT hover:underline">
              office@venguarddigital.com
            </a>
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="7. Beschwerderecht">
          <p>
            Du hast das Recht, dich bei der österreichischen Datenschutzbehörde
            zu beschweren:
          </p>
          <p>
            Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Wien.{' '}
            <a
              href="https://www.dsb.gv.at"
              className="text-cyan-DEFAULT hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.dsb.gv.at
            </a>
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="8. Externe Links und Dienste">
          <p>
            Unsere Website kann Links zu externen Diensten enthalten
            (z. B. Instagram, LinkedIn). Für den Datenschutz dieser Dienste ist
            der jeweilige Anbieter verantwortlich. Wir empfehlen, die
            Datenschutzerklärungen dieser Dienste zu lesen.
          </p>
        </Section>

        <div className="glow-divider" />

        <Section title="9. Änderungen dieser Datenschutzerklärung">
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung bei Änderungen der
            rechtlichen Rahmenbedingungen oder unserer Dienstleistungen anzupassen.
            Die aktuelle Version ist stets auf dieser Seite verfügbar.
          </p>
        </Section>
      </div>
    </section>
  )
}
