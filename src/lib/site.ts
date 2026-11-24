/** What the site says about itself, in one place. */
export const site = {
  name: "ZePhone",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zephone.zenoova.com",
  description:
    "ZePhone is a SIP softphone for macOS, Windows, Linux, iPhone, iPad and Android. Bring your own PBX or provider: nothing to sign up for, no ads.",
  tagline: "Your SIP line, on every device.",
  repo: "Zenoova/ZePhone",
  repoUrl: "https://github.com/Zenoova/ZePhone",
  email: "kellis@zenoova.com",
  company: { name: "Zenoova", url: "https://zenoova.com" },
  /** The projects of the dropdown of the navbar (the current one first). */
  projects: [
    { name: "ZePhone", href: "/", description: "SIP softphone for every device", logo: "/logos/zephone-icon.svg" },
  ],
} as const;

export const nav = [
  { label: "Download", href: "/download" },
  { label: "Changelog", href: "/changelog" },
  { label: "Support", href: "/support" },
] as const;

export const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
  { label: "Legal notice", href: "/legal" },
  { label: "Open-source licences", href: "/licenses" },
] as const;
