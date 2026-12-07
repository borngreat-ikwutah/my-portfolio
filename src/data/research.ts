export type ResearchEntry = {
  title: string
  summary: string
  tags: string[]
  status?: string
  links?: { label: string; href: string }[]
}

const RESEARCH: ResearchEntry[] = [
  {
    title: 'Static recompilation for Xbox Series X|S titles',
    summary:
      'Getting Scarlett-era binaries to run natively on x64 Windows: translating shaders, decoding BC7 textures, replaying script state, and validating D3D12 and PE output against the original title.',
    tags: ['Reverse engineering', 'Shader translation', 'D3D12', 'PE'],
    status: 'Ongoing',
    links: [
      { label: 'PortGT', href: 'https://github.com/borngreat-ikwutah/PortGT' },
    ],
  },
  {
    title: 'Native execution layers for console titles',
    summary:
      'Port layers where the game’s x64 code runs directly on the host CPU while its RDNA2 GPU code is recompiled for the installed graphics card — plus a Mach-O port target for iOS and macOS with multiplayer intact.',
    tags: ['Binary translation', 'RDNA2', 'Mach-O', 'Tooling'],
    status: 'Ongoing',
    links: [
      { label: 'myside', href: 'https://github.com/borngreat-ikwutah/myside' },
      { label: 'muguet', href: 'https://github.com/borngreat-ikwutah/muguet' },
    ],
  },
  {
    title: 'Digital twins and AI agents for context-aware micropayments',
    summary:
      'Researching how digital twins and agentic systems can price and settle micropayments from live context, so small transactions stay cheap, continuous, and aware of what the user is actually doing.',
    tags: ['Digital twins', 'AI agents', 'Micropayments', 'Systems design'],
    status: 'Ongoing',
  },
]

export default RESEARCH
