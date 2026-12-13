import type { Metadata } from "next";
import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";
import "./lanyard.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono-space", display: "swap" });

export const metadata: Metadata = {
  title: "Lanyard | The all-access client portal for event people",
  description:
    "Proposals, contracts, run-of-show, vendor files, invoices and recaps in one branded portal. Built for event agencies, freelancers and in-house event marketers.",
};

export default function LanyardRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${mono.variable} antialiased scroll-smooth`}>
      <body className="grain min-h-screen font-sans">{children}</body>
    </html>
  );
}
