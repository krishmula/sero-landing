import { Space_Grotesk } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Sero — Split the Bill, Not the Friendship",
  description:
    "Snap a photo of the receipt. Everyone claims their items. Sero handles the math. The modern way to split bills among roommates and friends.",
  openGraph: {
    title: "Sero — Split the Bill, Not the Friendship",
    description:
      "Snap a photo of the receipt. Everyone claims their items. Sero handles the math.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
