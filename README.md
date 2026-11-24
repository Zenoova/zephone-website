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
| The logos (the two rings of Zenoova, the two companions and the wordmark of ZePhone) | `public/logos/`, `src/components/site/logos.tsx` |
| The title, description, cards and canonical URL of every page | `src/lib/pages.ts` |
| The Open Graph and Twitter cards (`/og/<slug>`) | `src/app/og/[slug]/route.tsx`, `src/lib/og.tsx`, the blocks of `src/components/og/` |
| The structured data (JSON-LD) | `src/lib/jsonld.ts`, `src/components/site/json-ld.tsx` |

## Search and sharing

- Every page gets its title, description, canonical URL and Open Graph and Twitter cards from one entry of `src/lib/pages.ts`, which the
  sitemap and `/llms.txt` also read: add a page there and it appears everywhere.
- The cards are the blocks of [ogimagecn](https://www.ogimagecn.com) (`npx shadcn@latest add https://ogimagecn.com/r/<block>.json`), changed
  to the look of the site: Instrument Serif titles, the wordmark, neutral colours. Satori reads the fonts as WOFF files from
  `src/assets/fonts/`. They are drawn at build time and again every hour, which keeps the changelog card current.
- JSON-LD: the company and the website on every page; the application (with its version, once there is a release) and the questions of the
  FAQ on the landing page; the application for each system on the download pages; a breadcrumb and the type of page on all of them.
- The wordmark of ZePhone is the icon followed by `zephone` in Montserrat Light, outlined, at the spacing of the Zenoova and Kellis logos.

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

## Deployment

cPanel Git deployment (`.cpanel.yml`): a push to the repository installs the dependencies, builds, and restarts the application, which
Passenger runs through `server.js` (`next start` is a CLI, not an entry point that Passenger can load).

1. In cPanel, "Setup Node.js App": the application root and the application URL are `zephone.zenoova.com`, the startup file is `server.js`.
2. In "Git Version Control", clone the repository at that application root. `DEPLOYPATH` and the `nodevenv` folder in `.cpanel.yml` must
   match the application root (they are named after the domain, as for the other Zenoova applications).
3. Deploy HEAD Commit. The first build takes a few minutes.

`NEXT_PUBLIC_*` values are inlined at build time, so they are exported in `.cpanel.yml` and not only set in "Setup Node.js App" (see
`.env.example`).

## Logos of the servers

The marquee "Works with the server you already have" (`src/components/landing/servers.tsx`) draws the logos of `public/logos/partners/`, all painted
white by a CSS filter whatever their colours. To add one, drop its file there (a transparent PNG or an SVG) and add a line to `partners`; a
partner with no file yet is shown as its name (`wintoz.fr` is: the site only redirects to a Discord server, so no logo could be taken from it).
The marks without a wordmark (Asterisk, FRITZ!Box, Raspberry Pi, OVHcloud) come from [Simple Icons](https://simpleicons.org); the others from the
sites of their owners and from Wikimedia Commons. Names and logos belong to their owners.

## Changelog

`/changelog` reads the `CHANGELOG.md` of the ZePhone repository live from `raw.githubusercontent.com` (the `stable` branch first, where the release
workflow writes it, then `main`), kept for a minute. Every `## vX.Y.Z (date)` heading is a version. Until the file exists the page says the first
version is on its way.

## Before it goes live

- Fill in `src/lib/legal.ts` (address, registration number, host of the website): the legal notice shows only what is set.
- Point `zephone.zenoova.com` at the application. The store listings use `/privacy` and `/support`.
