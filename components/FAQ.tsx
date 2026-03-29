'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    question: 'Wie lange dauert es, eine Website zu erstellen?',
    answer:
      'Das hängt von Umfang und Komplexität ab. Eine einfache Landingpage ist in 3–5 Tagen fertig. Eine mehrseitige Business-Website dauert typischerweise 5–7 Werktage. Komplexere Projekte mit individuellen Features können 1–3 Wochen in Anspruch nehmen. Wir geben dir beim Erstgespräch eine klare Zeitschätzung.',
  },
  {
    question: 'Was kostet eine Website?',
    answer:
      'Unsere Pakete starten ab 500€ für eine Landingpage. Eine vollständige Business-Website beginnt ab 1.500€. Die genauen Kosten hängen von deinen Anforderungen ab – bei uns gibt es keine versteckten Kosten. Schau dir unsere Preisseite an oder kontaktiere uns für ein individuelles Angebot.',
  },
  {
    question: 'Welche Technologien verwendet ihr?',
    answer:
      'Wir arbeiten hauptsächlich mit Next.js, React und TypeScript für optimale Performance und SEO. Für Content-Management nutzen wir Sanity, Strapi oder WordPress – je nach Kundenwunsch. Beim Design setzen wir auf Figma, Tailwind CSS und Framer Motion für beeindruckende Animationen.',
  },
  {
    question: 'Bietet ihr auch Wartung und Support an?',
    answer:
      'Ja! Nach dem Launch bieten wir optionale Wartungspakete an. Diese beinhalten regelmäßige Updates, Security-Patches, kleine inhaltliche Änderungen und technischen Support. Frag uns beim Erstgespräch nach unseren aktuellen Wartungsoptionen.',
  },
  {
    question: 'Kann ich meine Website selbst bearbeiten?',
    answer:
      'Auf jeden Fall. Bei Websites mit CMS (Content Management System) kannst du Texte, Bilder und Inhalte selbst ändern – ganz ohne technisches Wissen. Wir zeigen dir alles in einer kurzen Einführungs-Session und stellen dir eine Schritt-für-Schritt-Anleitung bereit.',
  },
  {
    question: 'Was braucht ihr von mir, um zu starten?',
    answer:
      'Im Erstgespräch besprechen wir deine Ziele und Wünsche. Für den Start brauchen wir: dein Logo (oder wir erstellen eins), deine Texte und Inhalte (oder wir helfen dabei), Bilder/Fotos (oder wir wählen professionelle Stockfotos), und deine Farbvorstellungen oder ein Designreferenz.',
  },
  {
    question: 'Bietet ihr Ratenzahlung an?',
    answer:
      'Ja, bei Projekten ab 1.000€ bieten wir flexible Zahlungsmodelle an. Typischerweise: 50% bei Projektstart, 50% bei Abnahme. Bei größeren Projekten können auch andere Zahlungsvereinbarungen getroffen werden. Sprich uns einfach an.',
  },
  {
    question: 'Was ist, wenn mir das Design nicht gefällt?',
    answer:
      'Wir haben einen strukturierten Revisions-Prozess. Je nach Paket sind 1–3 Revisionsrunden inklusive. Im Starter-Gespräch definieren wir gemeinsam die Designrichtung (Farben, Stil, Beispielwebsites), sodass das erste Ergebnis schon sehr nah an deinen Vorstellungen ist. Deine Zufriedenheit hat oberste Priorität.',
  },
]

interface FAQProps {
  items?: FAQItem[]
}

export function FAQ({ items = faqItems }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <div
              className={`led-card overflow-hidden transition-all duration-300 ${
                isOpen ? 'shadow-[0_0_20px_rgba(0,212,255,0.08)]' : ''
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span
                  className={`font-syne font-600 text-base transition-colors duration-300 ${
                    isOpen ? 'text-cyan-DEFAULT' : 'text-white'
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isOpen
                      ? 'border-cyan-DEFAULT text-cyan-DEFAULT bg-cyan-DEFAULT/10'
                      : 'border-white/20 text-[#A0A0A0]'
                  }`}
                >
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="px-6 pb-5 text-[#A0A0A0] text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
