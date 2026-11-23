# zephone-website

The website of [ZePhone](https://github.com/Zenoova/ZePhone), the SIP softphone for every device: `zephone.zenoova.com`.

Next.js 16 (App Router, Cache Components), Tailwind CSS 4, dark mode only. The components come from shadcn registries:
[Arc UI](https://uiarc.dev) (button, popover, tabs, accordion, badge), [Aceternity UI](https://ui.aceternity.com) (the scroll animation of the
hero), [Magic UI](https://magicui.design) (marquee, number ticker, blur fade, border beam), a GitHub stars counter from
[chanhdai.com](https://chanhdai.com/components/github-stars), and the shadcn sheet, tooltip and separator. They were found with
[Shoogle](https://shoogle.dev) and are installed as source (`npx shadcn@latest add <registry url>`), so they live in `src/components`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

## Where things are

| What | Where |
|---|---|
| The landing page (hero, features, bento, privacy, FAQ) | `src/components/landing/`, assembled in `src/app/page.tsx` |
| The navbar (Zenoova mark, project switcher, links, GitHub stars, download button) | `src/components/site/navbar.tsx` |
| The page frame of the rails and crosses (after harness.io) | `src/components/site/section.tsx`, the `rails`, `rule`, `hatch`, `dots` and `halo` utilities of `src/app/globals.css` |
| The device detection and the download button that follows it | `src/lib/device.ts`, `src/lib/use-platform.ts`, `src/components/site/download-button.tsx` |
| Every way to install, per platform and distribution | `src/lib/channels.ts` |
| The star count and the releases (GitHub API, cached for an hour) | `src/lib/github.ts` |
| The text pages (privacy, terms, support, licences) | `content/*.md`, the legal notice in `src/app/legal/page.tsx` and `src/lib/legal.ts` |

## Download pages

`/download/<platform>` exists for `macos`, `ios`, `android`, `huawei`, `windows` and `linux`; the navbar and the hero send the visitor to the page of
their device. Each channel is `live` or `soon`:

- channels fed by the GitHub releases (Homebrew, Scoop, the apt, dnf and pacman repositories, the installers, the APK) become live by
  themselves when the first release of the `Zenoova/ZePhone` repository exists, and their direct links point at its assets;
- the stores (App Store, Google Play, AppGallery, Galaxy Store, Aptoide, Microsoft Store) are switched by hand: set `live: true`
  (and the URL, for the last three) in `stores` of `src/lib/channels.ts` when a listing is public. The page of the iPhone then redirects to
  the App Store by itself;
- winget, Chocolatey, the AUR and Snap are `soon` in `channels.ts` until their first package is published: change their `state`.

## Pictures

The screens come from the `store-assets` of the ZePhone repository (real screens of the application, with invented data):

```bash
node scripts/export-shots.mjs ../ZePhone/store-assets
```

## Before it goes live

- Fill in `src/lib/legal.ts` (address, registration number, host of the website): the legal notice shows only what is set.
- The Zenoova mark in `src/components/site/logos.tsx` is a stand-in: replace it with the real logo.
- Host it where Next.js runs (Vercel, or any Node host) and point `zephone.zenoova.com` at it. The store listings use `/privacy` and `/support`.
