import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SavedProvider } from "@/components/SavedContext";
import { Analytics } from "@vercel/analytics/react";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "Elite Education — India's Premier College Discovery Platform",
  description: "Discover, compare, and apply to India's top institutions. Find the perfect college based on your preferences, scores, and career goals.",
  keywords: "colleges in India, university search, B.Tech colleges, MBA colleges, engineering admissions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <SavedProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </SavedProvider>
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
