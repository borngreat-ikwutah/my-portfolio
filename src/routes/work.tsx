import { createFileRoute } from '@tanstack/react-router'
import SelectedWork from '@/components/sections/selected-work'
import SiteFooter from '@/components/site-footer'

export const Route = createFileRoute('/work')({
  head: () => ({
    meta: [
      { title: 'Work' },
      {
        name: 'description',
        content:
          'Projects by Borngreat Ikwutah: healthcare platforms, web3 hubs, and fintech interfaces, designed and shipped end to end.',
      },
    ],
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
        description="Every project here shipped to real users. Healthcare platforms, web3 hubs, and fintech interfaces, designed and built end to end."
      />
      <SiteFooter />
    </main>
  )
}
