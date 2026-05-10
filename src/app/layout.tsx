import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Golden Spoons Barasat | Authentic Indian Fine Dining',
  description: 'Experience luxury dining at Golden Spoons, Barasat. 4.7-star rated Indian cuisine. Dine-in, order online, or reserve your table today.',
  keywords: ["restaurant Barasat, Golden Spoons, fine dining Kolkata, best biryani Barasat"],
  openGraph: {
    "title": "Golden Spoons Barasat",
    "description": "Authentic dining in the heart of Barasat.",
    "type": "website",
    "siteName": "GOLDEN SPOONS"
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
