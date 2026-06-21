import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Providers from "@/components/layout/Providers";
import SkipLink from "@/components/layout/SkipLink";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CarbonIQ AI | Advanced Sustainability Intelligence",
  description: "Understand, track, and reduce your carbon footprint with intelligent insights and AI-driven reduction roadmaps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased selection:bg-emerald/30 bg-background text-foreground transition-colors duration-300`}>
        <Providers>
          <div className="relative min-h-screen flex flex-col">
            <SkipLink />
            <Navbar />
            <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
