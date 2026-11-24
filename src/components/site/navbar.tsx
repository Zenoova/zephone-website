import Link from "next/link";

import { GitHubStars } from "@/components/github-stars";
import { DownloadButton } from "@/components/site/download-button";
import { ZenoovaMark } from "@/components/site/logos";
import { MobileMenu } from "@/components/site/mobile-menu";
import { ProjectSwitcher } from "@/components/site/project-switcher";
import { getStars } from "@/lib/github";
import { nav, site } from "@/lib/site";

/**
 * The navbar, after eve.dev: the mark of the company, a slash, the switcher of its projects, the links, and on the right the star counter
 * of the repository and the download button of the visitor's device.
 */
export async function Navbar() {
  const stars = await getStars();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-(--nav) max-w-(--page) items-center gap-1 px-3 sm:px-5">
        <a href={site.company.url} aria-label={`${site.company.name}`} className="grid h-9 place-items-center rounded-lg px-2 text-foreground transition-colors hover:bg-muted/60">
          <ZenoovaMark className="h-[1.15rem] w-auto" />
        </a>
        <span className="select-none text-xl font-light text-line-strong" aria-hidden="true">
          /
        </span>
        <ProjectSwitcher />
        <nav className="ml-3 hidden items-center gap-0.5 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="hidden sm:block">
            <GitHubStars repo={site.repo} stargazersCount={stars} />
          </div>
          <DownloadButton size="sm" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
