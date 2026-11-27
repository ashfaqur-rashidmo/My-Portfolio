import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LoaderProvider } from "@/components/loader-provider";
import { SiteChrome } from "@/components/site-chrome";
import { ThemeScript } from "@/components/theme-script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Md. Ashfaqur Rashid — Full-Stack Developer & CSE Student",
    template: "%s | Md. Ashfaqur Rashid",
  },
  description:
    "Portfolio of Md. Ashfaqur Rashid — full-stack developer and CSE student building modern web applications and exploring technology through software development and research.",
  keywords: [
    "Md. Ashfaqur Rashid",
    "Full-Stack Developer",
    "CSE Student",
    "IIUC",
    "React",
    "Next.js",
    "MongoDB",
    "Portfolio",
  ],
  authors: [{ name: "Md. Ashfaqur Rashid" }],
  openGraph: {
    title: "Md. Ashfaqur Rashid — Full-Stack Developer",
    description:
      "Projects, certificates, research, and experience of a full-stack developer and CSE student from Chattogram, Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <LoaderProvider>
          <SiteChrome>{children}</SiteChrome>
        </LoaderProvider>
      </body>
    </html>
  );
}
