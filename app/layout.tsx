import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import DynamicLang from "@/components/DynamicLang";
import HydrationBoundary from "@/components/ui/HydrationBoundary";
import { Work_Sans, Libre_Baskerville, Azeret_Mono } from 'next/font/google';

const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-work-sans', display: 'swap' });
const libreBaskerville = Libre_Baskerville({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-libre-baskerville', display: 'swap' });
const azeretMono = Azeret_Mono({ subsets: ['latin'], variable: '--font-azeret-mono', display: 'swap' });

const title = "Xavier Pelchat - Full-Stack Developer | Web, Mobile & Applied AI";
const description = "Full-stack developer in Quebec building reliable web and mobile products with .NET, React, TypeScript, and applied AI.";

export const metadata: Metadata = {
  metadataBase: new URL("https://xpelch.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["/images/developer-workspace.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/developer-workspace.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} ${libreBaskerville.variable} ${azeretMono.variable}`} suppressHydrationWarning={true}>
        <HydrationBoundary>
          <LanguageProvider>
            <DynamicLang />
            {children}
          </LanguageProvider>
        </HydrationBoundary>
      </body>
    </html>
  );
}
