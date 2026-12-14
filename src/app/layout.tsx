import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: profile.bio,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white font-sans leading-snug text-neutral-900 antialiased">
        <main className="mx-auto max-w-[900px] px-6 pt-12 pb-16">{children}</main>
        <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
