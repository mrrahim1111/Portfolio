import type { Metadata } from "next";
import { Blinker, Ubuntu_Sans, Ubuntu_Sans_Mono } from "next/font/google";
import "./globals.css";

const blinker = Blinker({
  variable: "--font-blinker",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const ubuntuSans = Ubuntu_Sans({
  variable: "--font-ubuntu-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ubuntuMono = Ubuntu_Sans_Mono({
  variable: "--font-ubuntu-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahim Khan — AI/ML & Software Developer Portfolio",
  description:
    "Personal portfolio of Rahim Khan, a B.Tech Computer Science (AI & Data Science) student building AI/ML, IoT, and full-stack web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${blinker.variable} ${ubuntuSans.variable} ${ubuntuMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#070816] text-[#EEF2FF]">
        {children}
      </body>
    </html>
  );
}
