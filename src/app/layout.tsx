import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// One family for everything, so headings and body text always match.
const font = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kanyinya TSS – Technical Secondary School, Kigali",
    template: "%s | Kanyinya TSS",
  },
  description:
    "Kanyinya Technical Secondary School is a TVET school in Nyarugenge, Kigali offering Building Construction, Fashion Design and Automobile Technology (Levels 3–5) and short courses.",
};

export const viewport: Viewport = {
  themeColor: "#00143a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={font.variable} data-scroll-behavior="smooth">
      {/* suppressHydrationWarning: browser extensions add attributes to <body> */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
