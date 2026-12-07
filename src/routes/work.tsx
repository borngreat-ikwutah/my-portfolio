import { createFileRoute } from '@tanstack/react-router'
import SelectedWork from '@/components/sections/selected-work'
import SiteFooter from '@/components/site-footer'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/work')({
  head: () =>
    pageHead({
      title: 'Work — Borngreat Ikwutah',
      description:
        'Selected work by Borngreat Ikwutah: Chainspace HQ, Proxymed, Chepaticket, SendAm, Gigitright, Paxi and more — interfaces designed and built end to end, then shipped to real users.',
      path: '/work',
    }),
  component: Work,
})

function Work() {
  return (
    <main id="top" className="bg-paper text-ink">
      <SelectedWork
        eyebrow="Archive"
        heading="All"
        accent="work"
        headingLevel="h1"
        description="Every project here shipped to real users. Healthcare platforms, web3 hubs, and fintech interfaces, designed and built end to end."
      />
      <SiteFooter />
    </main>
  )
}
