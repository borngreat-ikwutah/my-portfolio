import {
  type IconType,
  SiAppwrite,
  SiBootstrap,
  SiBun,
  SiCss,
  SiDocker,
  SiEthereum,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHono,
  SiHtml5,
  SiInternetcomputer,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedux,
  SiShadcnui,
  SiSolana,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from '@icons-pack/react-simple-icons'

const SKILLS: { field: string; skills: { skill: string; icon: IconType }[] }[] =
  [
    {
      field: 'Frontend',
      skills: [
        { skill: 'html', icon: SiHtml5 },
        { skill: 'css', icon: SiCss },
        { skill: 'javascript', icon: SiJavascript },
        { skill: 'typescript', icon: SiTypescript },
        { skill: 'react', icon: SiReact },
        { skill: 'nextjs', icon: SiNextdotjs },
        { skill: 'tailwind', icon: SiTailwindcss },
        { skill: 'redux', icon: SiRedux },
        { skill: 'bootstrap', icon: SiBootstrap },
        { skill: 'shadcn/ui', icon: SiShadcnui },
      ],
    },
    {
      field: 'Backend',
      skills: [
        { skill: 'nodejs', icon: SiNodedotjs },
        { skill: 'express', icon: SiExpress },
        { skill: 'bun', icon: SiBun },
        { skill: 'hono', icon: SiHono },
        { skill: 'laravel', icon: SiLaravel },
        { skill: 'php', icon: SiPhp },
      ],
    },
    {
      field: 'Databases',
      skills: [
        { skill: 'postgresql', icon: SiPostgresql },
        { skill: 'mongodb', icon: SiMongodb },
        { skill: 'supabase', icon: SiSupabase },
        { skill: 'appwrite', icon: SiAppwrite },
      ],
    },
    {
      field: 'Blockchain',
      skills: [
        { skill: 'ethereum', icon: SiEthereum },
        { skill: 'solana', icon: SiSolana },
        { skill: 'internet computer', icon: SiInternetcomputer },
      ],
    },
    {
      field: 'Tools & Platforms',
      skills: [
        { skill: 'git', icon: SiGit },
        { skill: 'github', icon: SiGithub },
        { skill: 'docker', icon: SiDocker },
        { skill: 'nginx', icon: SiNginx },
        { skill: 'vercel', icon: SiVercel },
        { skill: 'figma', icon: SiFigma },
        { skill: 'postman', icon: SiPostman },
      ],
    },
  ]

export default SKILLS
