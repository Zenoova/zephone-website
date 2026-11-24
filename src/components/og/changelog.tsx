import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";
import { GridLines } from "@/components/og/grid-lines";

export interface ChangelogProps {
  version: string;
  date: string;
  title: string;
  items: string[];
  brand: string;
  logo?: string;
  /** The wordmark (data URI of an SVG or a PNG, 4.81 times wider than high): drawn instead of the mark and the name. */
  wordmark?: string;
}

export const Changelog = ({
  version,
  date,
  title,
  items,
  brand,
  logo = "",
  wordmark,
}: ChangelogProps) => (
  <div
    style={{
      backgroundColor: "#09090b",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(250,250,250,0.1), transparent 50%)",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      padding: "96px",
      position: "relative",
      width: "100%",
    }}
  >
    <GridLines color="#1f1f23" inset={48} variant="solid" />

    <div style={{ alignItems: "center", display: "flex", gap: "20px" }}>
      <Badge
        background="rgba(250,250,250,0.08)"
        borderColor="rgba(250,250,250,0.16)"
        color="#fafafa"
        style={{ fontSize: "28px", fontWeight: 700, gap: "8px" }}
      >
        {logo && !wordmark ? <BrandMark radius={4} size={20} src={logo} /> : null}
        {version}
      </Badge>
      {date ? (
        <div style={{ color: "#a1a1aa", display: "flex", fontSize: "28px" }}>
          {date}
        </div>
      ) : null}
    </div>

    <div
      style={{
        display: "flex",
        fontFamily: "Instrument Serif",
        fontSize: "104px",
        fontWeight: 400,
        letterSpacing: "-0.02em",
        marginTop: "28px",
      }}
    >
      {title}
    </div>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        marginTop: "36px",
      }}
    >
      {items.slice(0, 3).map((item) => (
        <div
          key={item}
          style={{ alignItems: "center", display: "flex", gap: "20px" }}
        >
          <div
            style={{
              alignItems: "center",
              backgroundColor: "rgba(250,250,250,0.08)",
              borderRadius: "999px",
              display: "flex",
              height: "40px",
              justifyContent: "center",
              width: "40px",
            }}
          >
            <svg
              fill="none"
              height="22"
              stroke="#fafafa"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              width="22"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div style={{ color: "#e4e4e7", display: "flex", fontSize: "32px" }}>
            {item}
          </div>
        </div>
      ))}
    </div>

    <div
      style={{
        alignItems: "center",
        display: "flex",
        gap: "12px",
        position: "absolute",
        right: "96px",
        top: "92px",
      }}
    >
      {wordmark ? (
        // Satori can paint `alt` text onto the image, so it stays empty.
        <img alt="" height={40} src={wordmark} width={192} />
      ) : (
        <>
          <BrandMark background="#fafafa" src={logo} />
          <div
            style={{
              color: "#71717a",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            {brand}
          </div>
        </>
      )}
    </div>
  </div>
);
