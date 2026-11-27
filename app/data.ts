export const github = 'https://github.com/jo0d5'

export type Project = {
  name: string
  lang: string
  text: string
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'aegis',
    lang: 'luau',
    text: 'roblox anti-cheat library. it sends a player’s velocity, distance and delta time to an external api and gets back whether they’re cheating.',
    links: [{ label: 'source', href: 'https://github.com/jo0d5/AegisLibrary' }],
  },
  {
    name: 'custom bots shop',
    lang: 'web',
    text: 'storefront for ordering custom discord bots, deployed on vercel.',
    links: [{ label: 'live site', href: 'https://project1-rosy-kappa.vercel.app/' }],
  },
  {
    name: 'enzo',
    lang: 'typescript',
    text: 'cli ai coding assistant. reads and edits files in your project, runs shell commands and keeps context across a session.',
    links: [{ label: 'source', href: 'https://github.com/jo0d5/Enzo' }],
  },
  {
    name: 'anomia os',
    lang: 'rust',
    text: 'small x86_64 operating system with a guided codebase that teaches how an os boots and how assembly turns into running code.',
    links: [
      { label: 'write-up', href: '/blog/anomia-os' },
      { label: 'source', href: 'https://github.com/jo0d5/anomiaos' },
    ],
  },
  {
    name: 'efe’s injector',
    lang: 'c#',
    text: 'bepinex / mono injector for gorilla tag that also protects loaded dlls from being dumped.',
    links: [{ label: 'source', href: 'https://github.com/jo0d5/EFE-Injector' }],
  },
]

export const stack = [
  { area: 'roblox', tools: 'luau' },
  { area: 'discord bots', tools: 'python, discord.py' },
  { area: 'systems', tools: 'rust, c++' },
  { area: 'apps and tools', tools: 'c#, python, typescript, electron' },
  { area: 'web and data', tools: 'flask, next.js, mysql' },
  { area: 'reversing', tools: '.net / mono, armdot deobfuscation' },
]
