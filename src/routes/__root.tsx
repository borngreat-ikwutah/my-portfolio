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
import { DEFAULT_DESCRIPTION, PERSON_SCHEMA, SITE_NAME } from '@/lib/seo'
import globalCss from '@/styles/globals.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { title: SITE_NAME },
      { name: 'description', content: DEFAULT_DESCRIPTION },
      { name: 'author', content: SITE_NAME },
      { name: 'creator', content: SITE_NAME },
      { name: 'publisher', content: SITE_NAME },
      { name: 'theme-color', content: '#faf6ee' },
      { name: 'color-scheme', content: 'light' },
      { name: 'robots', content: 'index, follow' },
      {
        name: 'googlebot',
        content:
          'index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1',
      },
    ],
    links: [
      { rel: 'stylesheet', href: geistCss },
      { rel: 'stylesheet', href: geistMonoCss },
      { rel: 'stylesheet', href: instrumentSerifCss },
      { rel: 'stylesheet', href: instrumentSerifItalicCss },
      { rel: 'stylesheet', href: globalCss },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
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
      {
        rel: 'icon',
        href: '/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      { rel: 'shortcut icon', href: '/favicon-16x16.png' },
      {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
        sizes: '180x180',
      },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(PERSON_SCHEMA),
      },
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
