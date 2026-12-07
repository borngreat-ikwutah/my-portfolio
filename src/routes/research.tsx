import { createFileRoute } from '@tanstack/react-router'
import OpenSource from '@/components/sections/open-source'
import Research from '@/components/sections/research'
import SiteFooter from '@/components/site-footer'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/research')({
  head: () =>
    pageHead({
      title: 'Research — Borngreat Ikwutah',
      description:
        'Research threads by Borngreat Ikwutah: static recompilation for Xbox Series X|S titles, native console port layers, and digital twins with AI agents for context-aware micropayments.',
      path: '/research',
    }),
  component: ResearchPage,
})

function ResearchPage() {
  return (
    <main id="top" className="bg-paper text-ink pt-14">
      <Research
        eyebrow="Research & experiments"
        heading="Open"
        accent="threads"
        headingLevel="h1"
        description="Long-running investigations, mostly below the interface: binary translation, GPU code, and how agents should move money. Every thread links to the code when it is public."
      />
      <OpenSource
        eyebrow="Open source"
        heading="Out"
        accent="in the wild"
        description="Repositories I maintain in public — desktop templates, developer tools, and small utilities that solved a problem I kept hitting."
      />
      <SiteFooter />
    </main>
  )
}
