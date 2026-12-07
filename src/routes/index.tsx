import { createFileRoute } from '@tanstack/react-router'
import Contact from '@/components/sections/contact'
import Hero from '@/components/sections/hero'
import OpenSource from '@/components/sections/open-source'
import Research from '@/components/sections/research'
import Screens from '@/components/sections/screens'
import SelectedWork from '@/components/sections/selected-work'
import { DEFAULT_DESCRIPTION, pageHead } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    pageHead({
      title: 'Borngreat Ikwutah — Software Engineer',
      description: DEFAULT_DESCRIPTION,
      path: '/',
      imageAlt: 'Borngreat Ikwutah, software engineer',
      type: 'profile',
    }),
  component: Home,
})

function Home() {
  return (
    <main>
      <Hero portraitSrc="/portrait-circle.jpg" />
      <SelectedWork limit={5} />
      <Screens />
      <Research />
      <OpenSource />
      <Contact />
    </main>
  )
}
