import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KIRASTORE — Professional Game Top Up Platform",
  description:
    "Top up Mobile Legends, Free Fire, PUBG, Genshin Impact, Valorant and more. Instant delivery, 24/7 support.",
  keywords: [
    "top up",
    "mobile legends diamonds",
    "free fire diamonds",
    "pubg uc",
    "genshin impact",
    "valorant points",
    "game top up",
  ],
  openGraph: {
    title: "KIRASTORE — Professional Game Top Up Platform",
    description: "Instant game top-ups with multiple payment methods",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-black">
      <body>
        {children}
      </body>
    </html>
  );
}
