import { createFileRoute } from '@tanstack/react-router'
import Container from '@/components/container'
import Experience from '@/components/sections/experience'
import Skills from '@/components/sections/skills'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () =>
    pageHead({
      title: 'About — Borngreat Ikwutah',
      description:
        'About Borngreat Ikwutah: four years across frontend and full-stack work, lead frontend at Chainspace HQ, and developer community leadership at GDG on Campus and Interswitch Developers Community.',
      path: '/about',
      type: 'profile',
    }),
  component: About,
})

function About() {
  return (
    <main>
      <Container className="font-base text-foreground pt-32 pb-10">
        <h1 className="font-heading mb-8 text-2xl sm:text-4xl">About</h1>

        <div className="mb-10 max-w-[62ch] text-base sm:text-lg">
          <p>
            I&apos;m a passionate software developer with 4 years of experience
            building modern web applications. Over the past few years, I&apos;ve
            specialized in React, TypeScript, and Node.js, creating scalable
            solutions for both startups and established companies. I enjoy
            tackling complex problems, learning new technologies, and
            collaborating with teams to deliver high-quality software that makes
            a real impact.
          </p>
        </div>

        <Skills />
        <Experience />
      </Container>
    </main>
  )
}
