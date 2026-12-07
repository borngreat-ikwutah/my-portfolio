import { createFileRoute } from '@tanstack/react-router'
import Container from '@/components/container'
import Experience from '@/components/sections/experience'
import Skills from '@/components/sections/skills'

export const Route = createFileRoute('/about')({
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
