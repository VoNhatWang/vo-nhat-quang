export interface Profile {
  name: string;
  alias: string;
  role: string;
  description: string;
  email: string;
  discord: string;
  github: string;
  patchstack: string;
  linkedin: string;
  facebook: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  href: string;
  meta: string;
  external?: boolean;
}

export const profile: Profile = {
  name: 'Võ Nhật Quang',
  alias: 'Brutal',
  role: 'Security Researcher · Penetration Tester · CTFer',
  description:
    'I focus on web application security. I study how vulnerabilities arise, practice penetration testing, and share what I learn through CTF write-ups and projects.',
  email: 'nhatwangcyber@gmail.com',
  discord: 'quagmire_gentleman',
  github: 'https://github.com/VoNhatWang',
  patchstack: 'https://vdp.patchstack.com/database/researchers/374f458c-38e4-441d-b221-b44ea29f818f',
  linkedin: 'https://www.linkedin.com/in/v%C3%B5-nh%E1%BA%ADt-quang-322b253b2/',
  facebook: 'https://www.facebook.com/vonhatquanggg/',
};

export const wangDefender = {
  name: 'WangDefender',
  title: 'Unified Security Architecture for the Digital Age',
  description:
    'A network security project focused on DDoS mitigation, brute-force protection, intrusion prevention, system performance, and data backup.',
  summary:
    'A unified security platform that protects the entire system — from network defense to data protection — while optimizing performance. Awarded third place at VISEF 2025–2026.',
  competition: 'VISEF 2025–2026',
  award: 'Third place',
  rank: '3rd',
};

export const projects: ProjectEntry[] = [
  {
    name: wangDefender.name,
    description: wangDefender.summary,
    href: 'projects/wangdefender/',
    meta: 'Overview',
  },
  {
    name: 'Portfolio',
    description: 'A static portfolio website built with Astro, TypeScript, and Tailwind CSS.',
    href: `${profile.github}/portfolio`,
    meta: 'GitHub',
    external: true,
  },
];
