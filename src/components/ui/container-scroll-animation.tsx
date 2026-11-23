"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

// Scroll animation container, from Aceternity UI (https://ui.aceternity.com/components/container-scroll-animation), adapted for the hero
// of ZePhone: the card is the window of the application (no bezel of its own), it tilts back at first and straightens as the page scrolls,
// and the title is no longer pushed away by it. The `matchMedia` read is a store, so no state is set in an effect.

const query = "(max-width: 768px)";
const subscribe = (notify: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener("change", notify);
  return () => list.removeEventListener("change", notify);
};

export const ContainerScroll = ({ titleComponent, children }: { titleComponent: string | ReactNode; children: ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.9", "end 0.6"] });
  const isMobile = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );

  const rotate = useTransform(scrollYProgress, [0, 1], [isMobile ? 12 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.9, 1] : [0.88, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div ref={containerRef} className="relative flex items-start justify-center px-3 pb-16 md:px-8 md:pb-28">
      <div className="relative w-full" style={{ perspective: "1400px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: string | ReactNode }) => {
  return (
    <motion.div style={{ translateY: translate }} className="mx-auto max-w-(--page) text-center">
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({ rotate, scale, children }: { rotate: MotionValue<number>; scale: MotionValue<number>; children: ReactNode }) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        transformOrigin: "50% 0%",
        boxShadow: "0 0 0 1px oklch(1 0 0 / 10%), 0 30px 60px -20px oklch(0 0 0 / 70%), 0 80px 120px -40px oklch(0 0 0 / 60%)",
      }}
      className="relative mx-auto mt-10 w-full max-w-6xl overflow-hidden rounded-2xl border border-line-strong bg-surface"
    >
      {children}
    </motion.div>
  );
};
