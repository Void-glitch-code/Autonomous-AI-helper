
import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Pathway",
  title: {
    default: "Pathway — Your AI Learning Workspace",
    template: "%s | Pathway",
  },
  description:
    "An intelligent learning workspace powered by Zera. Turn learning goals into structured, measurable progress.",
  category: "education",
  keywords: [
    "AI learning",
    "personal learning workspace",
    "AI tutor",
    "learning roadmap",
    "technical interview preparation",
    "skill development",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f2ec",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
