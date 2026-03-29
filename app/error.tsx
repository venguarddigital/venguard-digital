'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-syne text-fluid-lg font-800 text-white mb-4">
        Etwas ist schiefgelaufen
      </h1>
      <p className="text-[#A0A0A0] max-w-md mb-10">
        Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es erneut.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="btn-outline-glow px-8 py-4 text-base"
        >
          Erneut versuchen
        </button>
        <Link
          href="/"
          className="btn-glow inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-black"
        >
          Startseite
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
