import {
  Cormorant_Garamond,
  Bodoni_Moda,
  Great_Vibes,
  Pinyon_Script,
  Sacramento,
  Cinzel_Decorative,
  Cinzel,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sacramento",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Vimal & Ancy | Christian Wedding Invitation",
  description:
    "With God's grace and blessings, Vimal & Ancy invite you to celebrate their holy matrimony on 18 & 20 January 2027.",
  themeColor: "#d8c3dc",
};

export default function RootLayout({ children }) {
  const fontVars = [
    cormorant.variable,
    bodoni.variable,
    greatVibes.variable,
    pinyon.variable,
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
