"use client";

import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/arc/tabs/tabs";

type Item = { id: string; label: string; description?: string; content: ReactNode };

/** The distributions of Linux (or any set of groups) as tabs: the content of each is rendered on the server and handed over here. */
export function GroupTabs({ items }: { items: Item[] }) {
  return (
    <Tabs defaultValue={items[0].id}>
      <div className="overflow-x-auto pb-1">
        <TabsList aria-label="Distributions">
          {items.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.label.split(/,| and /)[0]}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {items.map((item) => (
        <TabsContent key={item.id} value={item.id} className="mt-6 flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-medium tracking-tight">{item.label}</h2>
            {item.description ? <p className="text-sm text-muted-foreground">{item.description}</p> : null}
          </div>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
