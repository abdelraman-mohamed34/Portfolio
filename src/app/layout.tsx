import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/shared/providers/smooth-scroll-provider";
import NavBar from "@/components/nav-bar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdelrahman Mohamed Sayed | Frontend & Software Engineer",
  description:
    "Frontend & Software Engineer specializing in building high-performance web applications, complex UI architecture, and interactive web experiences.",
  openGraph: {
    title: "Abdelrahman Mohamed Sayed | Frontend & Software Engineer",
    description:
      "Frontend & Software Engineer specializing in building high-performance web applications and interactive web experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelrahman Mohamed Sayed | Frontend & Software Engineer",
    description:
      "Frontend & Software Engineer specializing in building high-performance web applications and interactive web experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          <NavBar />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
