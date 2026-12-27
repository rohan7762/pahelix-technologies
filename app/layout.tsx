import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PAHELIX Technologies | Engineering Tomorrow",
  description: "PAHELIX Technologies builds thoughtful digital experiences, custom software, AI-powered solutions, and business automation.",
  applicationName: "PAHELIX Technologies",
  keywords: ["PAHELIX Technologies","software development","AI solutions","business automation","Nepal"],
  openGraph: { title: "PAHELIX Technologies", description: "Software, AI, and automation designed to move your business forward.", type: "website" },
  robots: { index: true, follow: true }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
