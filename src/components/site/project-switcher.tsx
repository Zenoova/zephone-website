"use client";

import { Check, ChevronDown, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/arc/popover/popover";
import { ZephoneWordmark } from "@/components/site/logos";
import { site } from "@/lib/site";

/** The project switcher of the navbar, next to the Zenoova mark: the current project, and the way back to the others. */
export function ProjectSwitcher() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="group flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/60 data-[state=open]:bg-muted/60"
        >
          <ZephoneWordmark className="h-[1.15rem] w-auto" alt={site.name} priority />
          <ChevronDown className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
          <span className="sr-only">Switch project</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-1.5">
        <p className="px-2.5 pt-1.5 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Zenoova projects</p>
        {site.projects.map((project, index) => (
          <PopoverClose asChild key={project.name}>
            <Link href={project.href} className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-muted/60">
              <span className="grid h-8 w-11 place-items-center rounded-md border border-line bg-surface">
                <Image src={project.logo} alt="" width={176} height={107} className="h-3.5 w-auto" unoptimized />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{project.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{project.description}</span>
              </span>
              {index === 0 ? <Check className="size-4 text-muted-foreground" aria-label="Current project" /> : null}
            </Link>
          </PopoverClose>
        ))}
        <div className="my-1.5 h-px bg-line" />
        <a
          href={site.company.url}
          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          All projects at zenoova.com
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </PopoverContent>
    </Popover>
  );
}
