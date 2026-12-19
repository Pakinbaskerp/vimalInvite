import localFont from "next/font/local";
import "./globals.css";

// Self-hosted font files (downloaded once into app/fonts/) instead of next/font/google,
// which needs a live connection to Google's CDN on every dev/build run. On networks that
// proxy or block that (common on corporate machines), next/font/google would hang or
// endlessly retry — which is what was causing the freezes. Local files load instantly
// and never touch the network.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond/400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond/400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond/500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond/500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond/600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond/600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/cormorant-garamond/700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/cormorant-garamond/700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const bodoni = localFont({
  src: [
    { path: "./fonts/playfair-display/500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/playfair-display/500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/playfair-display/600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/playfair-display/600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/playfair-display/700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/playfair-display/700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
});

const greatVibes = localFont({
  src: "./fonts/great-vibes/400-normal.woff2",
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const sacramento = localFont({
  src: "./fonts/sacramento/400-normal.woff2",
  weight: "400",
  variable: "--font-sacramento",
  display: "swap",
});

const cinzelDecorative = localFont({
  src: [
    { path: "./fonts/cinzel-decorative/400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cinzel-decorative/700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const cinzel = localFont({
  src: [
    { path: "./fonts/cinzel/600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cinzel/700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans/500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans/600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans/700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Vimal & Ancy | Christian Wedding Invitation",
  description:
    "With God's grace and blessings, Vimal & Ancy invite you to celebrate their holy matrimony on 18 & 20 January 2027.",
};

export const viewport = {
  themeColor: "#d8c3dc",
};

export default function RootLayout({ children }) {
  const fontVars = [
    cormorant.variable,
    bodoni.variable,
    greatVibes.variable,
    sacramento.variable,
    cinzelDecorative.variable,
    cinzel.variable,
    jakarta.variable,
  ].join(" ");

  return (
    <html lang="en">
      <body className={fontVars}>{children}</body>
    </html>
  );
}
