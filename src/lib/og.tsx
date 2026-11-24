import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

import { ogSize } from "@/lib/pages";

// The Open Graph cards: the blocks of `components/og` (ogimagecn), rendered by Satori through `next/og`.
// Satori reads TTF, OTF and WOFF (not WOFF2), so the fonts of the site are kept here as WOFF files.

const fontFile = (name: string) => readFile(join(process.cwd(), "src/assets/fonts", name));

async function fonts() {
  const [regular, semibold, bold, serif] = await Promise.all([fontFile("Geist-400.woff"), fontFile("Geist-600.woff"), fontFile("Geist-700.woff"), fontFile("InstrumentSerif-400.woff")]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Geist", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Instrument Serif", data: serif, weight: 400 as const, style: "normal" as const },
  ];
}

/** A logo of `public/logos` as a data URI, which is what Satori paints. */
export async function logoDataUri(name: "zephone-wordmark" | "zephone-icon"): Promise<string> {
  const svg = await readFile(join(process.cwd(), "public/logos", `${name}.svg`));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export async function renderCard(element: ReactElement) {
  return new ImageResponse(element, { ...ogSize, fonts: await fonts() });
}
