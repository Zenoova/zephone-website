import Image from "next/image";

/**
 * The Zenoova mark. A stand-in drawn for the site (a Z made of one stroke): swap it for the real logo by replacing this component,
 * or the file that it draws.
 */
export function ZenoovaMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 5.5h14L5 18.5h14" />
    </svg>
  );
}

/** The two companions of ZePhone. The artwork is black on transparent, so it is inverted to white on the dark page. */
export function ZephoneMark({ className = "size-6" }: { className?: string }) {
  return <Image src="/zephone-logo.svg" alt="" width={48} height={48} className={`${className} invert`} unoptimized priority />;
}
