import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";
import { GridLines } from "@/components/og/grid-lines";

export interface SimpleProps {
  label: string;
  title: string;
  description: string;
  brand: string;
  logo?: string;
  /** The wordmark (data URI of an SVG or a PNG, 4.81 times wider than high): drawn instead of the mark and the name. */
  wordmark?: string;
}

export const Simple = ({
  label,
  title,
  description,
  brand,
  logo,
  wordmark,
}: SimpleProps) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#09090b",
      backgroundImage:
        "radial-gradient(circle at 50% 0%, rgba(250,250,250,0.1), transparent 55%)",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "center",
      padding: "72px 96px 150px",
      position: "relative",
      width: "100%",
    }}
  >
    <GridLines color="#1f1f23" inset={48} variant="solid" />

    <Badge
      background="rgba(250,250,250,0.04)"
      borderColor="rgba(250,250,250,0.12)"
      color="#d4d4d8"
      style={{ fontSize: "24px", fontWeight: 600, padding: "8px 18px" }}
      uppercase
    >
      <div
        style={{
          backgroundColor: "#fafafa",
          borderRadius: "999px",
          height: "10px",
          width: "10px",
        }}
      />
      {label}
    </Badge>

    <div
      style={{
        display: "block",
        fontFamily: "Instrument Serif",
        fontSize: title.length > 34 ? 76 : title.length > 22 ? 88 : 104,
        fontWeight: 400,
        letterSpacing: "-0.02em",
        lineClamp: 2,
        lineHeight: 1,
        marginTop: "36px",
        maxWidth: "960px",
        textAlign: "center",
        wordBreak: "break-word",
      }}
    >
      {title}
    </div>

    <div
      style={{
        color: "#a1a1aa",
        display: "block",
        fontSize: "30px",
        lineClamp: 2,
        lineHeight: 1.4,
        marginTop: "28px",
        maxWidth: "820px",
        textAlign: "center",
        wordBreak: "break-word",
      }}
    >
      {description}
    </div>

    <div
      style={{
        alignItems: "center",
        bottom: "76px",
        color: "#fafafa",
        display: "flex",
        fontSize: "26px",
        fontWeight: 600,
        gap: "12px",
        position: "absolute",
      }}
    >
      {wordmark ? (
        // Satori can paint `alt` text onto the image, so it stays empty.
        <img alt="" height={36} src={wordmark} width={173} />
      ) : (
        <>
          <BrandMark background="#fafafa" size={28} src={logo} />
          {brand}
        </>
      )}
    </div>
  </div>
);
