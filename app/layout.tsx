import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WalletProvider } from '@/context/WalletContext';
import { ToastProvider } from '@/context/ToastContext';
import { BookmarkProvider } from '@/context/BookmarkContext';
import WalletModal from '@/components/WalletModal';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Agent Store - Discover & Use AI Agents Instantly",
  description: "The marketplace for onchain AI agents. Discover, try demos, read reviews, and start using AI agents in seconds. No technical knowledge required.",
  keywords: ["AI agents", "agent store", "marketplace", "blockchain", "ERC-8004", "onchain", "automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <WalletProvider>
          <ToastProvider>
            <BookmarkProvider>
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
              <WalletModal />
            </BookmarkProvider>
          </ToastProvider>
        </WalletProvider>
      </body>
    </html>
  );
}
