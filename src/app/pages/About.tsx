import { ArrowUpRight } from 'lucide-react'

import { education, experience, site, skills, stats } from '../../data/site'
import { ChapterLabel, Lines, Reveal } from '../components/motion'

function SectionHead({ chapter, title }: { chapter: string; title: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <ChapterLabel>{chapter}</ChapterLabel>
      <h2 className="font-display text-[30px] leading-none text-fg/90 sm:text-[38px]">{title}</h2>
    </div>
  )
}

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <ChapterLabel>Profile — 2026</ChapterLabel>
      <Lines
        as="h1"
        className="font-display mt-6 text-balance text-[42px] sm:text-[clamp(46px,8vw,120px)]"
        lines={['Builder first,', <span className="italic text-gold-soft">security always</span>]}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <Reveal>
          <div className="relative">
            <div data-print="hide" className="image-frame frame-line relative aspect-[3/4]">
              <img
                src="/images/savio.webp"
                alt={`Portrait of ${site.name}`}
                className="size-full object-cover object-[50%_12%] [filter:grayscale(0.65)_sepia(0.28)_contrast(1.04)_brightness(0.88)]"
              />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,transparent,rgb(11_7_5/0.55))]" />
            </div>
            <p data-print="hide" className="label mt-3 flex items-center justify-between text-faint">
              <span>Fig. 01 — Savio, Kochi</span>
              <span className="text-gold/50">2026</span>
            </p>
          </div>
          <ul className="label mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-gold"
                >
                  {s.label}
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed text-fg/90 sm:text-[22px]">
            <p>
              I am Savio, a 2026 BCA graduate in Kochi, now doing an MCA in cybersecurity at IGNOU. I build AI systems, then go looking for the places they
              fail.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[15.5px] leading-relaxed text-muted">
            <p>
              I started with Python, Django and relational databases, moved into RAG and NLP because that is where the interesting problems were, and picked
              up security tooling because every one of those systems ends up holding somebody else&apos;s data. Two SSRN papers, an AI fellowship and
              twenty-seven public repositories are all the same habit: learn by shipping something small and real.
            </p>
            <p>
              What I want next is an entry-level software engineering, DevSecOps or AI engineering role on a team that reviews code and takes security
              seriously. I am early in my career and I know it, which is why I would rather join people who are good at this than pretend I already am.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-14">
            <SectionHead chapter="Act I — Experience" title="Where I have worked" />
            <ol className="divide-y divide-line">
              {experience.map((e) => (
                <li key={`${e.title}-${e.period}`} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <span className="label pt-1 text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[15.5px] font-medium text-fg/95">{e.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.15} className="mt-14">
            <SectionHead chapter="Act II — Education" title="How I got here" />
            <ol className="divide-y divide-line">
              {education.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <span className="label pt-1 text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[15.5px] font-medium text-fg/95">{e.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.15} className="mt-14">
            <SectionHead chapter="Act III — Toolkit" title="What I build with" />
            <dl className="divide-y divide-line">
              {skills.map((group) => (
                <div key={group.label} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="label pt-1 text-faint">{group.label}</dt>
                  <dd className="text-[14.5px] leading-relaxed text-fg/85">{group.items}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-[46px] leading-none text-gold-soft sm:text-[64px]">{s.value}</p>
                <p className="label mt-2 hyphens-auto break-words text-faint">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  )
}
