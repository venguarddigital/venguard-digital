'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Venguard Digital hat unsere Website komplett neu gebaut. Das Ergebnis ist unglaublich – modern, schnell und unsere Anfragen haben sich seitdem verdreifacht.',
    name: 'Lisa Berger',
    company: 'Berger Immobilien GmbH',
    initials: 'LB',
    color: 'from-cyan-DEFAULT to-violet-DEFAULT',
    stars: 5,
  },
  {
    quote:
      'Endlich eine Agentur, die Deadlines einhält und wirklich zuhört. Das Design übertraf meine Erwartungen und die Kommunikation war top.',
    name: 'Michael Gruber',
    company: 'MG Consulting',
    initials: 'MG',
    color: 'from-violet-DEFAULT to-pink-500',
    stars: 5,
  },
  {
    quote:
      'Unser neues Branding fühlt sich genau richtig an. Das Team hat unsere Vision verstanden und perfekt umgesetzt. Absolut empfehlenswert!',
    name: 'Sarah Koller',
    company: 'Koller Beauty Studio',
    initials: 'SK',
    color: 'from-cyan-DEFAULT/80 to-violet-DEFAULT',
    stars: 5,
  },
  {
    quote:
      'Schnell, professionell und preiswert. Für ein Startup wie unseres war Venguard die perfekte Wahl. Die Website sieht aus wie von einer Big-Budget-Agentur.',
    name: 'Tom Weiß',
    company: 'TechStart Wien',
    initials: 'TW',
    color: 'from-violet-DEFAULT to-cyan-DEFAULT',
    stars: 5,
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <div className="relative">
      {/* Desktop: Grid */}
      <div className="hidden lg:grid grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="led-card p-6 cursor-default"
          >
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: t.stars }).map((_, si) => (
                <Star
                  key={si}
                  size={14}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <p className="text-[#D0D0D0] text-sm leading-relaxed mb-6 italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-syne font-700 text-sm text-white`}
              >
                {t.initials}
              </div>
              <div>
                <div className="text-white text-sm font-semibold">{t.name}</div>
                <div className="text-[#A0A0A0] text-xs">{t.company}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile: Carousel */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="led-card p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonials[current].stars }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-[#D0D0D0] text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center font-syne font-700 text-sm text-white`}
                >
                  {testimonials[current].initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">
                    {testimonials[current].name}
                  </div>
                  <div className="text-[#A0A0A0] text-xs">
                    {testimonials[current].company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#A0A0A0] hover:border-cyan-DEFAULT/40 hover:text-cyan-DEFAULT transition-all"
            aria-label="Vorheriges Testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-6 h-2 bg-cyan-DEFAULT'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#A0A0A0] hover:border-cyan-DEFAULT/40 hover:text-cyan-DEFAULT transition-all"
            aria-label="Nächstes Testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
