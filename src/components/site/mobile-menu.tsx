"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { legal, nav, site } from "@/lib/site";

/** The navigation of small screens: the same links as the navbar, and the legal pages. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open the menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72 gap-0 border-line bg-background p-0">
        <SheetHeader className="border-b border-line p-4">
          <SheetTitle>{site.name}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col p-2" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-muted/60">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mx-4 h-px bg-line" />
        <nav className="flex flex-col p-2" aria-label="Legal">
          {legal.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted/60 hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
