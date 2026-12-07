export type Project = {
  name: string
  description: string
  previewImage?: string
  repoUrl?: string
  liveLink?: string
  caseStudyUrl?: string
  stack?: string[]
}

const PROJECTS: Project[] = [
  {
    name: 'Chainspace HQ',
    description:
      'A Web3 Developer Hub where developers can learn about Web3 technologies, tools, and resources. Lead frontend development for the platform.',
    liveLink: 'https://www.chainspacehq.com/',
    previewImage: '/chainspace-hq-pics.png',
  },
  {
    name: 'Proxymed Healthcare',
    description:
      'A healthcare platform that provides telemedicine services, allowing patients to consult with doctors online. Built the reusable React frontend and API integrations.',
    liveLink: 'https://prxy.health/',
    previewImage: '/proxymed.png',
  },
  {
    name: 'Proxymed Admin Dashboard',
    description:
      'An admin dashboard for managing healthcare services and patient data.',
    liveLink: 'https://dashboard.prxy.health/',
    previewImage: '/proxymed-admin.png',
  },
  {
    name: 'Chepaticket',
    description:
      'A digital ticketing platform for discovering, booking, and managing event and transportation tickets, with organizer tools for event setup, sales monitoring, and attendee operations.',
    previewImage: '/screens/chepaticket.webp',
    stack: ['React', 'TypeScript', 'REST APIs'],
  },
  {
    name: 'SendAm',
    description:
      'A multi-tenant logistics and errands platform spanning customer and rider PWAs and an admin dashboard, including dispatch and distance-based pricing workflows.',
    stack: ['Bun', 'Hono', 'Drizzle ORM'],
  },
  {
    name: 'Gigitright',
    description:
      'A marketplace connecting skilled African freelancers with clients worldwide, matching talent and briefs by skill and job title.',
    liveLink: 'https://gigitright.com',
    previewImage: '/screens/gigitright.webp',
  },
  {
    name: 'Paxi',
    description:
      'A bill payment platform for paying utilities, airtime, and everyday services in one place.',
    liveLink: 'https://paxi.ng',
    previewImage: '/screens/paxi.webp',
  },
  {
    name: 'TechIgnite',
    description:
      'The event website for TechIgnite, the flagship event of Google Developer Groups on Campus, University of Uyo, delivered with a team of 20+ volunteers.',
    liveLink: 'https://techignite.net',
    previewImage: '/screens/techignite.webp',
  },
  {
    name: 'DeepSeek Wrapper',
    description:
      'A wrapper around the DeepSeek harness, exploring how to package an AI coding workflow behind a developer-facing interface.',
    repoUrl: 'https://github.com/borngreat-ikwutah/deepseek-wrapper',
    stack: ['Rust', 'AI tooling'],
  },
  {
    name: 'Hoobank',
    description:
      'A modern banking app that allows users to manage their finances, make transactions, and track spending.',
    liveLink: 'https://hoobank-cli.vercel.app/',
    repoUrl: 'https://github.com/borngreat-ikwutah/Hoobank-Cli',
    previewImage: '/hoobank-cli.png',
  },
  {
    name: 'Zentry',
    description:
      'A modern day clone of Zentry, a Web3 platform that connects users to the metaverse',
    liveLink: 'https://zentry-clone-ten-tau.vercel.app/',
    repoUrl: 'https://github.com/borngreat-ikwutah/zentry-clone',
    previewImage: '/zentry.png',
  },
]

export default PROJECTS
