import Image from "next/image";

import { cn } from "@/lib/utils";

/** The window of the Mac application: the title bar with its three buttons, and a real screen of the application below. */
export function MacWindow({ src, alt, width = 2400, height = 1538, title = "ZePhone", priority = false, className, sizes }: { src: string; alt: string; width?: number; height?: number; title?: string; priority?: boolean; className?: string; sizes?: string }) {
  return (
    <div className={cn("overflow-hidden bg-[#0b0f17]", className)}>
      <div className="flex h-9 items-center gap-2 border-b border-line bg-surface px-3.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="mx-auto -translate-x-[18px] text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes ?? "(min-width: 1152px) 1152px, 100vw"} className="block h-auto w-full" />
    </div>
  );
}
