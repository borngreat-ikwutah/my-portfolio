import { createFileRoute } from '@tanstack/react-router'
import Contact from '@/components/sections/contact'
import Hero from '@/components/sections/hero'
import SelectedWork from '@/components/sections/selected-work'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main>
      <Hero portraitSrc="/portrait.png" />
      <SelectedWork />
      <Contact />
    </main>
  )
}
