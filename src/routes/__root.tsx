import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import type { ReactNode } from 'react'
import geistCss from '@fontsource-variable/geist?url'
import geistMonoCss from '@fontsource-variable/geist-mono?url'
import instrumentSerifItalicCss from '@fontsource/instrument-serif/latin-400-italic.css?url'
import instrumentSerifCss from '@fontsource/instrument-serif/latin-400.css?url'
import Nav from '@/components/nav'
import { ThemeProvider } from '@/components/theme-provider'
import globalCss from '@/styles/globals.css?url'

const SITE_URL = 'https://borngreat-ikwutah.vercel.app'
const DESCRIPTION =
  'Frontend Software Engineer and Mobile Developer based in Nigeria. Passionate about creating beautiful and functional web and mobile applications using React, TanStack Start, and React Native.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { title: 'Borngreat Ikwutah' },
      { name: 'description', content: DESCRIPTION },
      {
        name: 'keywords',
        content:
          'Frontend Developer, Software Engineer, React, TanStack Start, TypeScript, React Native, Mobile Developer, Cross-platform Development, Nigeria',
      },
      { name: 'author', content: 'Borngreat Ikwutah' },
      { name: 'creator', content: 'Borngreat Ikwutah' },
      { name: 'publisher', content: 'Borngreat Ikwutah' },
      { name: 'robots', content: 'index, follow' },
      {
        name: 'googlebot',
        content:
          'index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1',
      },
      {
        property: 'og:title',
        content: 'Borngreat Ikwutah - Frontend & Mobile Developer',
      },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:site_name', content: 'Borngreat Ikwutah Portfolio' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: `${SITE_URL}/og-image.jpg` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Borngreat Ikwutah - Frontend & Mobile Developer',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Borngreat Ikwutah - Frontend & Mobile Developer',
      },
      { name: 'twitter:description', content: DESCRIPTION },
      { name: 'twitter:image', content: `${SITE_URL}/og-image.jpg` },
      { name: 'twitter:creator', content: '@borngreatik23' },
    ],
    links: [
      { rel: 'stylesheet', href: geistCss },
      { rel: 'stylesheet', href: geistMonoCss },
      { rel: 'stylesheet', href: instrumentSerifCss },
      { rel: 'stylesheet', href: instrumentSerifItalicCss },
      { rel: 'stylesheet', href: globalCss },
      { rel: 'canonical', href: SITE_URL },
      { rel: 'icon', href: '/favicon.ico' },
      {
        rel: 'icon',
        href: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        rel: 'icon',
        href: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      { rel: 'shortcut icon', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: Outlet,
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="font-sans">
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Nav />
          <div className="w-full overflow-x-hidden">{children}</div>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="bg-paper text-ink flex min-h-screen items-center justify-center px-5">
      <div className="border-ink/15 w-full max-w-xl border-t pt-8">
        <p className="text-ink/50 font-mono text-xs tracking-[0.2em] uppercase">
          Error 404
        </p>
        <h1 className="font-display mt-5 text-5xl leading-[0.9] font-extrabold tracking-[-0.04em] uppercase sm:text-7xl">
          Page not found.
        </h1>
        <Link
          to="/"
          className="group border-ink/30 hover:border-ink mt-8 inline-flex items-center gap-2 border-b pb-1 text-sm font-medium transition-colors"
        >
          Back home
          <span
            className="group-hover:text-accent transition-all group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          >
            &#8599;
          </span>
        </Link>
      </div>
    </main>
  )
}
