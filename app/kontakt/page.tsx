'use client'

import { useState } from 'react'
import { ArrowRight, Mail, MapPin, Instagram, CheckCircle, AlertCircle } from 'lucide-react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
}

export default function KontaktPage() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [state, setState] = useState<FormState>('idle')

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = 'Name ist erforderlich'
    if (!form.email.trim()) newErrors.email = 'E-Mail ist erforderlich'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Ungültige E-Mail-Adresse'
    if (!form.service) newErrors.service = 'Bitte wähle eine Dienstleistung'
    if (!form.message.trim()) newErrors.message = 'Projektbeschreibung ist erforderlich'
    else if (form.message.trim().length < 20)
      newErrors.message = 'Bitte beschreibe dein Projekt kurz (mind. 20 Zeichen)'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setState('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '6c65faff-dc89-4590-b714-acc338eb695a',
          subject: `Neue Anfrage von ${form.name} – Venguard Digital`,
          from_name: 'Venguard Digital Website',
          ...form,
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'Lead')
      }
      setState('success')
    } catch {
      setState('error')
    }
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrors({})
    setState('idle')
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,212,255,0.07) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="section-badge mb-6 inline-flex">Kontakt</div>
          <h1 className="font-syne text-fluid-lg font-800 mb-4">
            Lass uns{' '}
            <span className="gradient-text">zusammenarbeiten.</span>
          </h1>
          <p className="text-[#A0A0A0] text-lg leading-relaxed">
            Erzähl uns von deinem Projekt. Wir melden uns innerhalb von 24 Stunden
            mit einem ersten Feedback.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="led-card p-8 md:p-10">
              {state === 'success' ? (
                <div className="text-center py-12">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: 'rgba(0,212,255,0.1)' }}
                  >
                    <CheckCircle size={32} className="text-cyan-DEFAULT" />
                  </div>
                  <h2 className="font-syne text-2xl font-800 text-white mb-3">
                    Nachricht gesendet!
                  </h2>
                  <p className="text-[#A0A0A0] mb-8 max-w-xs mx-auto">
                    Danke für deine Anfrage. Wir melden uns innerhalb von 24 Stunden
                    bei dir.
                  </p>
                  <button
                    onClick={resetForm}
                    className="btn-outline-glow px-6 py-3 text-sm"
                  >
                    Neue Nachricht senden
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="font-syne text-xl font-700 text-white mb-8">
                    Dein Projekt
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Dein Name"
                        className={`form-input ${errors.name ? 'border-red-500/50 focus:border-red-500/70' : ''}`}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-red-400 text-xs flex items-center gap-1">
                          <AlertCircle size={10} />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                        E-Mail *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="deine@email.at"
                        className={`form-input ${errors.email ? 'border-red-500/50' : ''}`}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-red-400 text-xs flex items-center gap-1">
                          <AlertCircle size={10} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                      Telefon{' '}
                      <span className="text-[#606060]">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+43 123 456 789"
                      className="form-input"
                      autoComplete="tel"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                        Gewünschte Dienstleistung *
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`form-input ${errors.service ? 'border-red-500/50' : ''}`}
                      >
                        <option value="">Bitte wählen</option>
                        <option value="webdesign">Webdesign & Entwicklung</option>
                        <option value="branding">Branding & Identität</option>
                        <option value="social">Social Media</option>
                        <option value="all">Alles – Vollpaket</option>
                        <option value="other">Sonstiges / Frage</option>
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-red-400 text-xs flex items-center gap-1">
                          <AlertCircle size={10} />
                          {errors.service}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                        Budget
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Noch unklar</option>
                        <option value="under1000">Unter 1.000€</option>
                        <option value="1000-3000">1.000 – 3.000€</option>
                        <option value="3000-5000">3.000 – 5.000€</option>
                        <option value="over5000">Über 5.000€</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-medium text-[#A0A0A0] mb-2">
                      Projektbeschreibung *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Erzähl uns von deinem Projekt – was soll die Website können? Wer ist deine Zielgruppe? Hast du Beispielwebsites, die dir gefallen?"
                      rows={5}
                      className={`form-input resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-red-400 text-xs flex items-center gap-1">
                        <AlertCircle size={10} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {state === 'error' && (
                    <div
                      className="mb-5 px-4 py-3 rounded-lg text-sm text-red-400 flex items-center gap-2"
                      style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                    >
                      <AlertCircle size={14} />
                      Etwas ist schiefgelaufen. Bitte versuche es erneut oder
                      schreib uns direkt per E-Mail.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={state === 'loading'}
                    className="btn-glow w-full py-4 text-base font-bold text-black flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:animation-none"
                  >
                    {state === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Wird gesendet...
                      </>
                    ) : (
                      <>
                        Nachricht senden
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-[#606060] text-xs text-center mt-4">
                    Deine Daten werden vertraulich behandelt und nicht weitergegeben.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-syne text-xl font-700 text-white mb-6">
                Direkter Kontakt
              </h2>

              <div className="space-y-4">
                <a
                  href="mailto:office@venguarddigital.com"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 group"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(0,212,255,0.1)' }}
                  >
                    <Mail size={18} className="text-cyan-DEFAULT" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A0A0A0] mb-0.5">E-Mail</p>
                    <p className="text-white text-sm font-medium group-hover:text-cyan-DEFAULT transition-colors">
                      office@venguarddigital.com
                    </p>
                  </div>
                </a>

                <div
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(139,92,246,0.1)' }}
                  >
                    <MapPin size={18} className="text-violet-DEFAULT" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A0A0A0] mb-0.5">Standort</p>
                    <p className="text-white text-sm font-medium">Wien, Österreich</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div
              className="p-5 rounded-xl"
              style={{
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.12)',
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full bg-green-400"
                  style={{ boxShadow: '0 0 8px rgba(74,222,128,0.6)' }}
                />
                <span className="text-green-400 text-xs font-semibold">Online</span>
              </div>
              <p className="text-white text-sm font-semibold mb-1">
                Antwortzeit: innerhalb 24h
              </p>
              <p className="text-[#A0A0A0] text-xs leading-relaxed">
                Wir antworten auf jede Anfrage persönlich – kein automatisches
                Copy-Paste.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-[#A0A0A0] text-sm font-medium mb-4">
                Folge uns auf Social Media
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/venguard.digital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
                  style={{ border: '1px solid rgba(255,255,255,0.08)', color: '#A0A0A0' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
                    e.currentTarget.style.color = '#00D4FF'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = '#A0A0A0'
                  }}
                >
                  <Instagram size={16} />
                  Instagram
                </a>
              </div>
            </div>

            {/* Process */}
            <div
              className="p-5 rounded-xl space-y-4"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
            >
              <h3 className="font-syne font-700 text-white text-sm">
                So läuft&apos;s ab:
              </h3>
              {[
                { step: '01', text: 'Du sendest das Formular ab' },
                { step: '02', text: 'Wir melden uns innerhalb 24h' },
                { step: '03', text: '30-Minuten Kennenlern-Call' },
                { step: '04', text: 'Angebot & Projektstart' },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-3">
                  <span
                    className="text-xs font-syne font-700 w-6 flex-shrink-0"
                    style={{ color: 'rgba(0,212,255,0.6)' }}
                  >
                    {item.step}
                  </span>
                  <span className="text-[#D0D0D0] text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
