import { BrandMark } from "@/components/og/brand-mark";
import { GridLines } from "@/components/og/grid-lines";

export interface LogoProps {
  brand: string;
  tagline?: string;
  monogram?: string;
  background: string;
  logo?: string;
  /** The wordmark (data URI of an SVG or a PNG, 4.81 times wider than high): drawn instead of the tile and the name. */
  wordmark?: string;
}

export const Logo = ({
  brand,
  tagline,
  monogram,
  background,
  logo = "",
  wordmark = "",
}: LogoProps) => {
  const isColor = background.startsWith("#");

  return (
    <div
      style={{
        alignItems: "center",
        backgroundColor: isColor ? background : "#09090b",
        backgroundImage: isColor
          ? `radial-gradient(circle at 50% 42%, rgba(250,250,250,0.1), transparent 58%)`
          : background,
        color: "#fafafa",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "center",
        position: "relative",
        width: "100%",
      }}
    >
      <GridLines color="#1f1f23" inset={48} variant="solid" />

      {wordmark ? (
        // Satori can paint `alt` text onto the image, so it stays empty.
        <img alt="" height={156} src={wordmark} width={750} />
      ) : (
        <>
          <BrandMark
            background="#fafafa"
            radius={28}
            size={140}
            src={logo}
            style={
              logo
                ? undefined
                : {
                    color: "#09090b",
                    fontSize: "72px",
                    fontWeight: 700,
                  }
            }
          >
            {monogram}
          </BrandMark>

          <div
            style={{
              display: "flex",
              fontSize: "96px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              marginTop: "44px",
            }}
          >
            {brand}
          </div>
        </>
      )}

      {tagline ? (
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontFamily: "Instrument Serif",
            fontSize: wordmark ? "56px" : "32px",
            marginTop: wordmark ? "40px" : "16px",
          }}
        >
          {tagline}
        </div>
      ) : null}
    </div>
  );
};
