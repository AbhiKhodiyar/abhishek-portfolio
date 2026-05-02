import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  // Added metadataBase to resolve the 'localhost' build warning
  metadataBase: new URL('https://abhishek-khodiyar.vercel.app'), 
  title: "Abhishek Khodiyar | Full-Stack Developer & Data Enthusiast",
  description: "Portfolio of Abhishek Khodiyar, a Full-Stack Developer and Data Enthusiast specialized in AI-driven automation, scalable web apps, and data engineering.",
  keywords: ["Abhishek Khodiyar", "Full-Stack Developer", "Data Enthusiast", "React Developer", "Next.js Portfolio", "AI Automation", "Vadodara"],
  authors: [{ name: "Abhishek Khodiyar" }],
  creator: "Abhishek Khodiyar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://abhishek-khodiyar.vercel.app", 
    title: "Abhishek Khodiyar | Full-Stack Developer & Data Enthusiast",
    description: "Building scalable, intelligent web apps with a focus on performance and AI integration.",
    siteName: "Abhishek Khodiyar Portfolio",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "Abhishek Khodiyar Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Khodiyar | Full-Stack Developer",
    description: "Full-Stack Developer & Data Enthusiast based in Vadodara, India.",
    images: ["/og-image.png"], 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 min-h-screen flex flex-col transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}