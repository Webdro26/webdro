import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveals from "@/components/ScrollReveals";

export const metadata: Metadata = {
  title: { default: "Webdro — Digital Design & Technology Studio", template: "%s | Webdro" },
  description: "Webdro builds thoughtful digital experiences, custom software, mobile applications and growth systems for ambitious businesses.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title: "Webdro — Digital Design & Technology Studio", description: "Ideas into impact.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll/><ScrollReveals/><Navbar />
<main className="site-main">
  <div className="page-panel">{children}</div>
</main>
<Footer /></body></html>;
}
