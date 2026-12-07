import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RESEARCH from '@/data/research'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Research({
  eyebrow = 'Research',
  heading = 'What I am',
  accent = 'digging into',
  description = 'Systems work that starts below the interface: binary translation, GPU code, and how agents should move money. Notes and repos only — no papers yet.',
  headingLevel = 'h2',
}: {
  eyebrow?: string
  heading?: string
  accent?: string
  description?: string
  headingLevel?: 'h1' | 'h2'
}) {
  const root = useRef<HTMLElement>(null)
  const Heading = headingLevel

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {})

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.research-heading-line > span', {
          yPercent: 110,
          duration: 1,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        })

        gsap.utils.toArray<HTMLElement>('.research-row').forEach((row) => {
          gsap.from(row, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 92%' },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="research"
      ref={root}
      className="bg-paper text-ink relative py-24 md:pt-28 md:pb-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="border-ink/15 flex flex-col gap-8 border-t pt-10 md:flex-row md:items-end md:justify-between md:gap-16">
          <div>
            <p className="text-ink/55 font-mono text-[10px] tracking-[0.22em] uppercase">
              {eyebrow}
            </p>

            <Heading className="font-display mt-5 text-[clamp(2.6rem,6.8vw,5.8rem)] leading-[0.84] font-extrabold tracking-[-0.045em] uppercase">
              <span className="research-heading-line block overflow-hidden">
                <span className="block">{heading}</span>
              </span>
              <span className="research-heading-line block overflow-hidden">
                <span className="text-ink/70 block pr-2 font-serif text-[0.92em] tracking-[-0.02em] normal-case italic">
                  {accent}
                </span>
              </span>
            </Heading>
          </div>

          <div className="md:max-w-xs md:pb-3">
            <p className="text-ink/45 font-mono text-[10px] tracking-[0.22em] uppercase">
              {String(RESEARCH.length).padStart(2, '0')} threads
            </p>
            <p className="text-ink/65 mt-3 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-10">
          {RESEARCH.map((entry, index) => (
            <article
              key={entry.title}
              className="research-row border-ink/15 group grid gap-5 border-b py-8 md:grid-cols-[4rem_1fr_12rem] md:gap-10 md:py-10"
            >
              <p className="text-ink/35 font-mono text-[10px] tracking-[0.22em] uppercase md:pt-1.5">
                {String(index + 1).padStart(2, '0')}
              </p>

              <div>
                <h3 className="font-display max-w-[38ch] text-lg leading-[1.15] font-semibold tracking-[-0.02em] sm:text-2xl">
                  {entry.title}
                </h3>

                <p className="text-ink/65 mt-3 max-w-[64ch] text-sm leading-relaxed">
                  {entry.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border-ink/15 text-ink/60 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:pt-1.5 md:text-right">
                {entry.status && (
                  <p className="text-ink/45 font-mono text-[10px] tracking-[0.22em] uppercase">
                    {entry.status}
                  </p>
                )}

                {entry.links && (
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 md:mt-3 md:justify-end">
                    {entry.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-ink/70 hover:text-ink group/link inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300"
                        >
                          {link.label}
                          <span
                            className="group-hover/link:text-accent transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            aria-hidden
                          >
                            &#8599;
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
