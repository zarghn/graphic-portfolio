import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Graphic World — The Studio | Zahra Ghorbani",
  description:
    "Interactive 3D creative studio portfolio covering UI/UX design, Keymode dual art direction, graphic design campaigns, digital painting, and photography.",
  openGraph: {
    title: "Graphic World — The Studio",
    description:
      "Interactive 3D studio desk built with Next.js, Three.js, GSAP, Motion, and a RAG concierge.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#120b07",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
