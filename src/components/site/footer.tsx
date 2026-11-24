import Link from "next/link";

import { Brand } from "@/components/site/icons";
import { ZenoovaMark, ZephoneWordmark } from "@/components/site/logos";
import { Section } from "@/components/site/section";
import { legal, nav, site } from "@/lib/site";

const columns = [
  { title: "Product", links: [...nav, { label: "Source code", href: site.repoUrl }] },
  { title: "Legal", links: legal },
] as const;

export function Footer() {
  return (
    <footer>
      <Section>
        <div className="grid gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex max-w-sm flex-col gap-4">
            <p className="text-base font-medium text-foreground">{site.tagline}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">A SIP softphone for your own PBX or provider: nothing to sign up for, no ads, on the open-source Baresip engine.</p>
            <a href={site.repoUrl} className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <Brand name="github" className="size-4" />
              {site.repo}
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">{column.title}</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("http") ? (
                      <a href={link.href} className="text-foreground/80 transition-colors hover:text-foreground">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-foreground/80 transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Section>
      <Section>
        <Link href="/" aria-label={`${site.name}, home`} className="block px-6 py-12 sm:px-10 sm:py-16">
          <ZephoneWordmark className="h-auto w-full" alt="" />
        </Link>
      </Section>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-(--page) flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:px-10">
          <a href={site.company.url} className="flex items-center gap-2 transition-colors hover:text-foreground">
            <ZenoovaMark className="h-3 w-auto" />© 2026 {site.company.name}
          </a>
          <span>ZePhone is built on the open-source Baresip engine.</span>
        </div>
      </div>
    </footer>
  );
}
