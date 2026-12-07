import { createFileRoute } from '@tanstack/react-router'
import OpenSource from '@/components/sections/open-source'
import Research from '@/components/sections/research'
import SiteFooter from '@/components/site-footer'

export const Route = createFileRoute('/research')({
  head: () => ({
    meta: [
      { title: 'Research' },
      {
        name: 'description',
        content:
          'Research and open-source work by Borngreat Ikwutah: static recompilation, native port layers, agentic micropayments, and the tools built along the way.',
      },
    ],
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
