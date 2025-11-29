import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Clink — 4 Free Drinks Every Month",
  description: "Get your first drink free at participating bars. 1 free drink per bar per night. Up to 4 drinks every month."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans gradient-bg min-h-screen`}>
        {children}
      </body>
    </html>
  );
}


