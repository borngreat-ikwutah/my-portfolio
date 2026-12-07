import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'
import OPEN_SOURCE from '@/data/open-source'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function OpenSource({
  eyebrow = 'Open source',
  heading = 'Built',
  accent = 'in the open',
  description = 'Tools I wrote for myself, then cleaned up and published. Fork them, open issues, or send a patch.',
}: {
  eyebrow?: string
  heading?: string
  accent?: string
  description?: string
}) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {})

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.oss-heading-line > span', {
          yPercent: 110,
          duration: 1,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 78%' },
        })

        gsap.utils.toArray<HTMLElement>('.oss-card').forEach((card) => {
          gsap.from(card, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 94%' },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="open-source"
      ref={root}
      className="bg-paper text-ink relative pt-8 pb-24 md:pt-10 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="border-ink/15 flex flex-col gap-8 border-t pt-10 md:flex-row md:items-end md:justify-between md:gap-16">
          <div>
            <p className="text-ink/55 font-mono text-[10px] tracking-[0.22em] uppercase">
              {eyebrow}
            </p>

            <h2 className="font-display mt-5 text-[clamp(2.6rem,6.8vw,5.8rem)] leading-[0.84] font-extrabold tracking-[-0.045em] uppercase">
              <span className="oss-heading-line block overflow-hidden">
                <span className="block">{heading}</span>
              </span>
              <span className="oss-heading-line block overflow-hidden">
                <span className="text-ink/70 block pr-2 font-serif text-[0.92em] tracking-[-0.02em] normal-case italic">
                  {accent}
                </span>
              </span>
            </h2>
          </div>

          <div className="md:max-w-xs md:pb-3">
            <p className="text-ink/45 font-mono text-[10px] tracking-[0.22em] uppercase">
              {String(OPEN_SOURCE.length).padStart(2, '0')} public repos
            </p>
            <p className="text-ink/65 mt-3 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 md:grid-cols-2">
          {OPEN_SOURCE.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="oss-card group border-ink/15 flex flex-col border-b py-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-mono text-[12px] tracking-[0.04em] sm:text-[13px]">
                  <span className="text-ink/35" aria-hidden>
                    /
                  </span>
                  {repo.name}
                </h3>

                <span
                  aria-hidden
                  className="text-ink/35 group-hover:text-accent shrink-0 text-base transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  &#8599;
                </span>
              </div>

              <p className="text-ink/65 mt-3 max-w-[46ch] text-sm leading-relaxed">
                {repo.description}
              </p>

              <div className="text-ink/45 mt-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase">
                <span>{repo.language}</span>
                {repo.stars > 0 && (
                  <>
                    <span className="text-ink/20" aria-hidden>
                      /
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3" strokeWidth={2} aria-hidden />
                      {repo.stars}
                    </span>
                  </>
                )}
              </div>
            </a>
          ))}
        </div>

        <a
          href="https://github.com/borngreat-ikwutah?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="group border-ink/30 hover:border-ink mt-10 inline-flex items-center gap-2 border-b pb-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300"
        >
          All repositories
          <span
            aria-hidden
            className="group-hover:text-accent transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          >
            &#8599;
          </span>
        </a>
      </div>
    </section>
  )
}
