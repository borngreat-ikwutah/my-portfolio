export const SITE_URL = 'https://borngreat-ikwutah.vercel.app'
export const SITE_NAME = 'Borngreat Ikwutah'
export const DEFAULT_OG_IMAGE = '/og-image.jpg'

export const DEFAULT_DESCRIPTION =
  'Borngreat Ikwutah is a software engineer in Uyo, Nigeria, building product interfaces with React and TypeScript, researching static recompilation and native port layers, and shipping open-source tooling.'

type PageHeadOptions = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article' | 'profile'
}

/**
 * Builds the head payload for one route: title, description, canonical, Open
 * Graph and Twitter tags. Root only owns charset, viewport, icons and styles,
 * so every route supplies its own title and description here.
 */
export function pageHead({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SITE_NAME} — software engineer`,
  type = 'website',
}: PageHeadOptions) {
  const url = `${SITE_URL}${path}`
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
      { name: 'twitter:image:alt', content: imageAlt },
      { name: 'twitter:creator', content: '@borngreatik23' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/portrait-circle.jpg`,
  jobTitle: 'Software Engineer',
  description: DEFAULT_DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uyo',
    addressRegion: 'Akwa Ibom',
    addressCountry: 'NG',
  },
  sameAs: [
    'https://github.com/borngreat-ikwutah',
    'https://www.linkedin.com/in/borngreat-ikwutah/',
    'https://x.com/borngreatik23',
  ],
  knowsAbout: [
    'React',
    'TypeScript',
    'TanStack Start',
    'Node.js',
    'Static recompilation',
    'Reverse engineering',
  ],
}
