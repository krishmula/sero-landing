import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Sero — Split the Bill, Not the Friendship",
  description:
    "Snap a photo of the receipt. Everyone claims their items. Sero handles the math. The modern, friendly way to split bills.",
  openGraph: {
    title: "Sero — Split the Bill, Not the Friendship",
    description:
      "Snap a photo of the receipt. Everyone claims their items. Sero handles the math.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
