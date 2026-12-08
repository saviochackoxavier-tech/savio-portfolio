import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { ChapterLabel, Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

const contact = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: 'in/savio-chacko-xavier', href: 'https://www.linkedin.com/in/savio-chacko-xavier-0a1364375/' },
  { label: 'GitHub', value: 'saviochackoxavier-tech', href: 'https://github.com/saviochackoxavier-tech' },
  { label: 'ORCID', value: '0009-0004-6363-2619', href: 'https://orcid.org/0009-0004-6363-2619' },
]

export function Footer() {
  const time = useLocalTime()

  return (
    <footer id="contact" className="relative mt-28 border-t border-line sm:mt-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_20%_0%,rgb(217_163_94/0.09),transparent)]" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <ChapterLabel>End credits — Contact</ChapterLabel>

        <div className="mt-8 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div>
            <Lines
              as="h2"
              className="font-display text-[42px] sm:text-[clamp(46px,7.6vw,112px)]"
              lines={['Hiring, or', <span className="italic text-gold-soft">building something</span>]}
            />
            <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="btn-gold">
                  <span className="max-[359px]:hidden">{site.email}</span>
                  <span className="hidden max-[359px]:inline">Email</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </Magnetic>
              <a href={site.socials[0].href} target="_blank" rel="noreferrer" className="btn-ghost">
                GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
            </Reveal>
            <p className="label mt-7 flex items-center gap-2.5 text-muted">
              <span className="size-1.5 animate-pulse rounded-full bg-gold" />
              {site.availability}
            </p>
          </div>

          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 border-b border-line pb-5">
              <img src="/images/savio-avatar.jpg" alt="" width={44} height={44} className="size-11 shrink-0 border border-gold/30 object-cover" />
              <div>
                <p className="label text-fg">{site.name}</p>
                <p className="label mt-1.5 text-faint">{site.role}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-[15px] leading-relaxed text-muted">
              AI engineering, backend or DevSecOps. I reply to everything, usually the same day.
            </p>
            <dl className="mt-8 border-t border-line text-[13.5px]">
              {contact.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="label text-faint">{row.label}</dt>
                  <dd>
                    <a
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="link-draw text-fg/90 transition-colors hover:text-gold-soft"
                    >
                      {row.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          <p className="label text-faint">Type — Cormorant, Inter, Plex Mono</p>
          <p className="label text-faint sm:text-center">Built with React, Vite and Motion</p>
          <p className="label text-faint sm:text-right">Key art — made for this site</p>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="label flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-gold">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label text-faint">
            {site.location} · {time} IST
          </p>
          <p className="label text-faint">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
