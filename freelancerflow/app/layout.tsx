import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jayden - Automation Specialist | Fiverr Portfolio",
  description: "Professional automation specialist building systems that work. Fiverr portfolio showcasing AI automation, business process optimization, and custom development.",
  keywords: ["automation", "Fiverr", "portfolio", "AI", "business process", "developer", "freelancer"],
  authors: [{ name: "Jayden" }],
  openGraph: {
    title: "Jayden - Automation Specialist",
    description: "Professional automation specialist building systems that work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}