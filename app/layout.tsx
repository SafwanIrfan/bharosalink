import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "BharosaLink — Buy & sell in DMs without getting scammed",
  description:
    "One protected micro-escrow link for social commerce. Payment locks until delivery. Zero app downloads.",
  openGraph: {
    title: "BharosaLink — Buy & sell in DMs without getting scammed",
    description:
      "One protected micro-escrow link for social commerce. Payment locks until delivery. Zero app downloads.",
    type: "website",
    siteName: "BharosaLink",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BharosaLink — Buy & sell in DMs without getting scammed",
    description:
      "One protected micro-escrow link for social commerce. Payment locks until delivery. Zero app downloads.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0E0F0E] text-[#F3F5F3] font-sans selection:bg-[#2F6B47]/40 selection:text-[#F3F5F3]">
        {children}
      </body>
    </html>
  );
}
