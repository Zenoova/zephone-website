import { BrandMark } from "@/components/og/brand-mark";
import { GridLines } from "@/components/og/grid-lines";

export interface ShadcnRegistry6Props {
  title: string;
  description: string;
  brand: string;
  logo?: string;
  /** The wordmark (data URI of an SVG or a PNG, 4.81 times wider than high): drawn instead of the mark and the name. */
  wordmark?: string;
}

export const ShadcnRegistry6 = ({
  title,
  description,
  brand,
  logo = "",
  wordmark,
}: ShadcnRegistry6Props) => (
  <div
    style={{
      backgroundColor: "#09090b",
      color: "#f4f4f5",
      display: "flex",
      height: "100%",
      position: "relative",
      width: "100%",
    }}
  >
    {/* Border frame */}
    <GridLines color="#27272a" inset={48} variant="solid" />

    {/* Logo + Brand */}
    <div
      style={{
        alignItems: "center",
        display: "flex",
        gap: "16px",
        left: "72px",
        position: "absolute",
        top: "72px",
      }}
    >
      {wordmark ? (
        // Satori can paint `alt` text onto the image, so it stays empty.
        <img alt="" height={56} src={wordmark} width={269} />
      ) : (
        <>
          <BrandMark background="#ffffff" radius={12} size={64} src={logo} />
          <span
            style={{
              fontSize: "32px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {brand}
          </span>
        </>
      )}
    </div>

    {/* Title + Description */}
    <div
      style={{
        borderTop: "2px solid #27272a",
        bottom: "96px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        left: 0,
        position: "absolute",
        right: 0,
        top: "160px",
      }}
    >
      <div
        style={{
          borderBottom: "2px solid #27272a",
          borderTop: "2px solid #27272a",
          display: "flex",
          fontFamily: "Instrument Serif",
          fontSize: title.length > 40 ? 84 : 104,
          fontWeight: 400,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          padding: "8px 72px",
          textWrap: "balance",
        }}
      >
        {title}
      </div>
      {description ? (
        <div
          style={{
            borderBottom: "2px solid #27272a",
            color: "#a1a1aa",
            display: "flex",
            fontSize: "28px",
            fontWeight: 400,
            lineHeight: 1.25,
            padding: "32px 72px",
            textWrap: "balance",
          }}
        >
          {description}
        </div>
      ) : null}
    </div>
  </div>
);
