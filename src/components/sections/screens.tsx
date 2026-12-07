import { useCallback, useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SCREENS from '@/data/screens'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Screens({
  eyebrow = 'In the browser',
  title = 'Recent screens',
}: {
  eyebrow?: string
  title?: string
}) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const goTo = useCallback((next: number) => {
    const el = track.current
    const slide = el?.children[next] as HTMLElement | undefined
    if (!el || !slide) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({
      left: slide.offsetLeft - el.offsetLeft,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const first = el.children[0] as HTMLElement | undefined
        const second = el.children[1] as HTMLElement | undefined
        if (!first) return

        const step = second
          ? second.offsetLeft - first.offsetLeft
          : first.offsetWidth
        setIndex(
          Math.min(
            SCREENS.length - 1,
            Math.max(0, Math.round(el.scrollLeft / step)),
          ),
        )
      })
    }

    el.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {})

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: root.current, start: 'top 82%' },
          })
          .from('.screens-head', { y: 22, opacity: 0, duration: 0.7 })
          .from(
            '.screens-slide',
            { y: 36, opacity: 0, duration: 0.8, stagger: 0.08 },
            '-=0.4',
          )
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  const total = String(SCREENS.length).padStart(2, '0')
  const current = String(index + 1).padStart(2, '0')

  return (
    <section
      id="screens"
      ref={root}
      className="bg-paper text-ink relative pt-4 pb-16 md:pb-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="screens-head flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-ink/55 font-mono text-[10px] tracking-[0.22em] uppercase">
              {eyebrow}
            </p>
            <p className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.02em] italic">
              {title}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p
              className="text-ink/45 font-mono text-[10px] tracking-[0.22em] uppercase"
              aria-live="polite"
            >
              {current}
              <span className="text-ink/25 mx-1.5" aria-hidden>
                /
              </span>
              {total}
            </p>

            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous screen"
              className="border-ink/20 hover:bg-ink hover:text-bone focus-visible:outline-accent inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === SCREENS.length - 1}
              aria-label="Next screen"
              className="border-ink/20 hover:bg-ink hover:text-bone focus-visible:outline-accent inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="mt-8 flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Recent project screens"
        >
          {SCREENS.map((screen, i) => (
            <a
              key={screen.name}
              href={screen.href}
              target="_blank"
              rel="noreferrer"
              className="screens-slide group w-[86%] shrink-0 snap-start sm:w-[64%] lg:w-[56%]"
              aria-label={`${screen.name} — ${screen.caption}`}
              aria-hidden={i === index ? undefined : true}
              tabIndex={i === index ? 0 : -1}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-[#f1e3ca] md:rounded-[26px]">
                <img
                  src={screen.image}
                  alt={`${screen.name} homepage screenshot`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
                <span className="bg-ink/0 group-hover:bg-ink/10 absolute inset-0 transition-colors duration-500" />
                <span className="bg-ink text-bone pointer-events-none absolute top-4 right-4 translate-y-1 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Visit
                  <span className="ml-1" aria-hidden>
                    &#8599;
                  </span>
                </span>
              </div>

              <div className="mt-4">
                <p className="font-display text-sm font-semibold tracking-[-0.01em] sm:text-base">
                  {screen.name}
                </p>
                <p className="text-ink/50 mt-1 font-mono text-[10px] tracking-[0.16em] uppercase">
                  {screen.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
