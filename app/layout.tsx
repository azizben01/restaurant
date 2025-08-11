import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "The Cappuccino - Restaurant & Games",
  description:
    "Welcome to The Cappuccino - Enjoy delicious food, play games, and earn rewards!",
  keywords: "restaurant, coffee, games, rewards, coupons, menu",
  authors: [{ name: "The Cappuccino" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        {children}
        {/* Footer with Developer Credit */}
        <footer className="bg-amber-800 text-white py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-amber-200 text-sm">
              &copy; 2024 The Cappuccino. All rights reserved. | Developed by{" "}
              <span className="font-semibold text-white">AziKazi</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
