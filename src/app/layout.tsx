import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anudeepika Dasari | DevOps & Cloud Engineer",
  description: "DevOps & Cloud Engineer with 4+ years of experience automating CI/CD pipelines, optimizing cloud infrastructure, and improving system reliability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#0a0f1e] text-white selection:bg-cyan-500/30">
        {children}
      </body>
    </html>
  );
}
