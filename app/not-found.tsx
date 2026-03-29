import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-syne text-[8rem] font-800 leading-none gradient-text-static mb-4">
        404
      </h1>
      <h2 className="font-syne text-2xl font-700 text-white mb-4">
        Seite nicht gefunden
      </h2>
      <p className="text-[#A0A0A0] max-w-md mb-10">
        Die Seite, die du suchst, existiert nicht oder wurde verschoben.
      </p>
      <Link
        href="/"
        className="btn-glow inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-black"
      >
        Zurück zur Startseite
        <ArrowRight size={16} />
      </Link>
    </section>
  )
}
