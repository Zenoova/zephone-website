import Image from "next/image";

import { cn } from "@/lib/utils";

// The logos of the Zenoova family share one box, 107.26 units high. The artwork is in `public/logos` (white, for the dark page), and the
// wordmark is the icon followed by the name in Montserrat Light, outlined, with the spacing of the Zenoova and Kellis logos.

/** The two rings of Zenoova. Drawn inline, so that it takes the colour of the text. */
export function ZenoovaMark({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 179.71 107.26" className={cn("max-w-none shrink-0", className)} fill="currentColor" aria-hidden="true">
      <path d="M86.99,90.34c-8.82,8.03-20.52,12.92-33.36,12.92-27.36,0-49.63-22.26-49.63-49.63S26.27,4,53.63,4c12.84,0,24.54,4.9,33.36,12.92.92-.98,1.88-1.93,2.87-2.84C80.32,5.34,67.6,0,53.63,0,24.01,0,0,24.01,0,53.63s24.01,53.63,53.63,53.63c13.97,0,26.69-5.34,36.23-14.08-.99-.91-1.95-1.86-2.87-2.84Z" />
      <path d="M103.26,53.63c0,14.54-6.28,27.63-16.27,36.71-9.02-9.59-14.54-22.51-14.54-36.71s5.52-27.12,14.54-36.71c9.99,9.09,16.27,22.18,16.27,36.71Z" />
      <path d="M179.71,53.63c0,29.62-24.01,53.63-53.63,53.63-13.96,0-26.68-5.33-36.22-14.08,10.7-9.81,17.4-23.9,17.4-39.55s-6.7-29.74-17.4-39.55C99.4,5.33,112.12,0,126.08,0c29.62,0,53.63,24.01,53.63,53.63Z" />
    </svg>
  );
}

/** The two companions of ZePhone, alone. */
export function ZephoneMark({ className = "h-6 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/logos/zephone-icon.svg" alt="" width={176} height={107} className={cn("max-w-none shrink-0", className)} priority={priority} unoptimized />;
}

/** The two companions and the name: the logo of ZePhone. */
export function ZephoneWordmark({ className = "h-6 w-auto", alt = "ZePhone", priority = false }: { className?: string; alt?: string; priority?: boolean }) {
  return <Image src="/logos/zephone-wordmark.svg" alt={alt} width={516} height={107} className={cn("max-w-none shrink-0", className)} priority={priority} unoptimized />;
}
