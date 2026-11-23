# Open-source licences

ZePhone is built on open-source software. The main components are below. The complete notices, with every library the application bundles and the licences of the native components, are in [THIRD_PARTY_NOTICES.md](https://github.com/Zenoova/ZePhone/blob/main/THIRD_PARTY_NOTICES.md) in the source repository, and the full licence texts ship inside the application.

## The engine

| Component | Role | Licence |
|---|---|---|
| [Baresip](https://github.com/baresip/baresip) | The SIP user agent that places and receives the calls | BSD-3-Clause |
| [libre](https://github.com/baresip/re) | SIP, RTP and networking library used by Baresip | BSD-3-Clause |
| [OpenSSL](https://www.openssl.org/) | TLS and SRTP | Apache-2.0 |
| [Opus](https://opus-codec.org/) | The Opus audio codec | BSD-3-Clause |
| [spandsp](https://www.soft-switch.org/) | The G.722 codec, on the desktop builds that include it | LGPL-2.1 (linked dynamically) |

## The application

| Component | Role | Licence |
|---|---|---|
| [Tauri](https://tauri.app/) | The application shell on desktop and mobile | MIT or Apache-2.0 |
| [React](https://react.dev/) | The interface | MIT |
| [Radix UI](https://www.radix-ui.com/), [shadcn/ui](https://ui.shadcn.com/) and [Arc UI](https://uiarc.dev) | Interface components | MIT |
| [Lucide](https://lucide.dev/) | Icons | ISC |

## This website

The website is built with Next.js, React, Tailwind CSS, shadcn/ui, Arc UI, Magic UI, Aceternity UI, Motion and Simple Icons (CC0). The brand marks of the stores and platforms belong to their owners and appear only to say where ZePhone can be installed.

## Questions

Write to [kellis@zenoova.com](mailto:kellis@zenoova.com) for the source code of a component that asks for it.
