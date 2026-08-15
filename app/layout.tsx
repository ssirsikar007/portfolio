import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/animation/CustomCursor";
import { PageTransition } from "@/components/animation/PageTransition";
import { Nav } from "@/components/ui/Nav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Suraj Sirsikar — Lead Software Engineer",
  description:
    "Portfolio of Suraj Sirsikar, a Lead Software Engineer / Tech Lead specializing in distributed systems and backend engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <CustomCursor />
        <Nav />
        <main id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
      </body>
    </html>
  );
}
