# zephone-website

The website of [ZePhone](https://github.com/Zenoova/ZePhone), the SIP softphone for every device: `zephone.zenoova.com`.

Next.js 16 (App Router, exported as static files), Tailwind CSS 4, dark mode only. The components come from shadcn registries:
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
| The navbar (Zenoova mark, project menu, links, GitHub stars, download button) | `src/components/site/navbar.tsx` |
| The project menu, and the reading of its list | `src/components/site/project-switcher.tsx`, `project-menu.tsx`, `src/lib/projects.ts` |
| The page frame of the rails and crosses (after harness.io) | `src/components/site/section.tsx`, the `rails`, `rule`, `hatch`, `dots` and `halo` utilities of `src/app/globals.css` |
| The device detection, the download button that follows it, and the download section | `src/lib/device.ts`, `src/lib/use-platform.ts`, `src/components/site/download-button.tsx`, `src/components/download/` |
| Every way to install, per platform and distribution | `src/lib/channels.ts` |
| The star count and the releases (GitHub API) | `src/lib/github.ts`, read in the browser through `src/lib/use-live.ts` |
| The text pages (privacy, terms, support, licences) | `content/*.md`, the legal notice in `src/app/legal/page.tsx` and `src/lib/legal.ts` |
| The logos (the two rings of Zenoova, the two companions and the wordmark of ZePhone) | `public/logos/`, `src/components/site/logos.tsx` |
| The title, description, cards and canonical URL of every page | `src/lib/pages.ts` |
| The Open Graph and Twitter cards (`/og/<slug>.png`) | `src/app/og/[slug]/route.tsx`, `src/lib/og.tsx`, the blocks of `src/components/og/` |
| The structured data (JSON-LD) | `src/lib/jsonld.ts`, `src/components/site/json-ld.tsx` |

## Search and sharing

- Every page gets its title, description, canonical URL and Open Graph and Twitter cards from one entry of `src/lib/pages.ts`, which the
  sitemap and `/llms.txt` also read: add a page there and it appears everywhere.
- The cards are the blocks of [ogimagecn](https://www.ogimagecn.com) (`npx shadcn@latest add https://ogimagecn.com/r/<block>.json`), changed
  to the look of the site: Instrument Serif titles, the wordmark, neutral colours. Satori reads the fonts as WOFF files from
  `src/assets/fonts/`. They are drawn when the site is built, so the changelog card shows the version of the last build.
- JSON-LD: the company and the website on every page; the application (with its version, once there is a release) and the questions of the
  FAQ on the landing page; the application for each system on the download pages; a breadcrumb and the type of page on all of them.
- The wordmark of ZePhone is the icon followed by `zephone` in Montserrat Light, outlined, at the spacing of the Zenoova and Kellis logos.

## Download pages

The download section (`src/components/download/download-picker.tsx`) works as the install box of bun.com: a row of platforms, then under it a
row of the ways to install on that platform (store, package manager, installer), and the command to copy or the button of the one that is
picked. It is centred on the screen, and picking a platform swaps the content at once and the address with it.

- `/download` opens on the device of the visitor; `/download/<platform>` (`macos`, `windows`, `linux`, `ios`, `android`, `huawei`) opens on that
  platform, with its own title and metadata, and is what the navbar and the hero lead to. On an iPhone the page goes straight to the App Store
  once its listing is public;
- the direct links (disk image, installers, packages, AppImage, APK) are the assets of the **latest GitHub release**: read from the API
  by the browser of the visitor. Before the first release they point at the releases page;
- every way to install is `live` or `soon` (`src/lib/channels.ts`). Those fed by the releases (Homebrew, Scoop, the apt, dnf and pacman
  repositories, the installers, the APK) become live by themselves when the first release exists;
- the stores (App Store, Google Play, AppGallery, Galaxy Store, Aptoide, Microsoft Store) are switched by hand: set `live: true` (and the URL,
  for the last three) in `stores` of `src/lib/channels.ts` when a listing is public;
- winget, Chocolatey, the AUR and Snap are `soon` in `channels.ts` until their first package is published: change their `state`.

## Pictures

The screens come from the `store-assets` of the ZePhone repository (real screens of the application, with invented data):

```bash
node scripts/export-shots.mjs ../ZePhone/store-assets
```

## What is read live

The site is made of static files, with no server of its own. The star count, the releases (and with them the download links) and the
changelog are read from GitHub by the visitor's browser, and kept five minutes in the tab: the API allows each visitor 60 requests an
hour. Until the answer arrives, and when GitHub does not answer, a page shows what the site was built with (`src/lib/use-live.ts`).
What search engines and social networks read, the JSON-LD and the cards, is only renewed by a build.

The project menu reads `database/projects.json` of [Zenoova/zenoova](https://github.com/Zenoova/zenoova), the list shared by the sites
of Zenoova: a project is added there, not here. `NEXT_PUBLIC_PROJECTS_URL` points at another list, for example a local one.

## Deployment

GitHub Pages: every push to `main` is checked, built into `out/` and published by `.github/workflows/deploy.yml`. It can also be
started by hand from the Actions tab.

Set up once:

1. The repository has to be public (or the organization on a paid plan).
2. In "Settings → Pages", choose "GitHub Actions" as the source, and set the custom domain `zephone.zenoova.com`.
3. In the DNS zone, `zephone.zenoova.com` is a `CNAME` to `zenoova.github.io`.
4. Once the certificate is issued, turn on "Enforce HTTPS".

The site expects to be at the root of a domain: at `zenoova.github.io/zephone-website`, its pictures would not be found.

`NEXT_PUBLIC_*` values are inlined at build time (see `.env.example`).

## Logos of the servers

The marquee "Works with the server you already have" (`src/components/landing/servers.tsx`) draws the logos of `public/logos/partners/`, all painted
white by a CSS filter whatever their colours. To add one, drop its file there (a transparent PNG or an SVG) and add a line to `partners`; a
logo of wintoz.fr is the trident of its Discord server icon, traced by hand into `wintoz.svg` (the trident alone, without the disc).
The marks without a wordmark (Asterisk, FRITZ!Box, Raspberry Pi, OVHcloud) come from [Simple Icons](https://simpleicons.org); the others from the
sites of their owners and from Wikimedia Commons. Names and logos belong to their owners.

## Changelog

`/changelog` reads the `CHANGELOG.md` of the ZePhone repository live from `raw.githubusercontent.com` (the `stable` branch first, where the release
workflow writes it, then `main`). Every `## vX.Y.Z (date)` heading is a version. Until the file exists the page says the first
version is on its way.

## Before it goes live

- Fill in `src/lib/legal.ts` (address and registration number of the publisher): the legal notice shows only what is set.
- The store listings use `/privacy` and `/support`.
