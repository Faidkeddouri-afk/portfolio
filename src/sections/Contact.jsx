import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowUpRight } from '../components/Icons'
import { profile } from '../data/content'

// ─────────────────────────────────────────────────────────────
//  ▶ TO ACTIVATE THE FORM: create a form at https://formspree.io,
//    then replace "YOUR_FORM_ID" below with your form's ID.
//    Until then, the form gracefully falls back to opening the
//    visitor's email client (mailto).
// ─────────────────────────────────────────────────────────────
const FORMSPREE_ID = 'YOUR_FORM_ID'
const FORMSPREE_ACTIVE = FORMSPREE_ID !== 'YOUR_FORM_ID'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    // Fallback: no Formspree configured → compose a mailto.
    if (!FORMSPREE_ACTIVE) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name') || 'a visitor'}`)
      const body = encodeURIComponent(
        `${data.get('message') || ''}\n\n— ${data.get('name') || ''} (${data.get('email') || ''})`,
      )
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const socials = [
    { icon: MailIcon, label: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkedInIcon, label: 'LinkedIn', href: profile.socials.linkedin },
    { icon: GitHubIcon, label: 'GitHub', href: profile.socials.github },
  ]

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something."
              lead="Open to AI engineering roles, research collaborations, and interesting problems. The fastest way to reach me is below."
            />

            <div className="mt-10 space-y-3">
              {socials.map((s) => (
                <Reveal key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-line bg-surface/40 px-5 py-4 transition-all hover:border-accent/50 hover:bg-surface"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-surface-2 text-accent-hi transition-colors group-hover:bg-accent-gradient group-hover:text-bg">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1 text-sm text-text">{s.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-hi" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="card space-y-5 p-7 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" placeholder="Your name" required />
                <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="What's on your mind?"
                  className="w-full resize-none rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-bg shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              {status === 'success' && (
                <p className="text-sm text-accent-hi">
                  Thanks — your message is on its way. I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please email me directly at {profile.email}.
                </p>
              )}
              {!FORMSPREE_ACTIVE && (
                <p className="text-xs text-muted/70">
                  This form opens your email client until a Formspree ID is added.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type, placeholder, required }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
      />
    </div>
  )
}
