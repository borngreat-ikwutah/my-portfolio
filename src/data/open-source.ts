export type OpenSourceRepo = {
  name: string
  description: string
  language: string
  url: string
  stars: number
}

const OPEN_SOURCE: OpenSourceRepo[] = [
  {
    name: 'tanstack-tauri-template',
    description:
      'A starter for desktop apps built with TanStack Router, Tauri, React 19, TypeScript and Tailwind v4 in Vite.',
    language: 'TypeScript',
    url: 'https://github.com/borngreat-ikwutah/tanstack-tauri-template',
    stars: 2,
  },
  {
    name: 'solana-account-viewer',
    description:
      'Paste Solana addresses and read SOL balances across Mainnet, Devnet and Testnet through raw JSON-RPC — no SDK, ~72 kB gzipped.',
    language: 'TypeScript',
    url: 'https://github.com/borngreat-ikwutah/solana-account-viewer',
    stars: 0,
  },
  {
    name: 'deepseek-wrapper',
    description:
      'A lightweight, cross-distro Linux desktop wrapper for DeepSeek Harness, packaged as an AppImage with CI builds.',
    language: 'Rust',
    url: 'https://github.com/borngreat-ikwutah/deepseek-wrapper',
    stars: 0,
  },
  {
    name: 'dev-lens',
    description:
      'AI code review and explanation running fully on the edge with Hono and Workers AI, so no third-party API keys ever reach the client.',
    language: 'TypeScript',
    url: 'https://github.com/borngreat-ikwutah/dev-lens',
    stars: 0,
  },
  {
    name: 'nodex-desktop',
    description:
      'A remote desktop app built with Wails, Go and React, organised as a Turborepo monorepo with a shared UI package.',
    language: 'TypeScript',
    url: 'https://github.com/borngreat-ikwutah/nodex-desktop',
    stars: 0,
  },
  {
    name: 'volt-share',
    description:
      'An energy credit system that lets people get electricity instantly and repay over time through Interswitch payments.',
    language: 'TypeScript',
    url: 'https://github.com/borngreat-ikwutah/volt-share',
    stars: 1,
  },
]

export default OPEN_SOURCE
