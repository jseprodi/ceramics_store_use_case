import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";
import { CartNavLink } from "@/components/cart/CartNavLink";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ceramics Storefront",
  description: "Handcrafted ceramics powered by Kontent.ai",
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
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <CartProvider>
          <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Ceramics Store
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/products" className="hover:underline">
                Products
              </Link>
              <CartNavLink />
            </nav>
          </div>
          </header>
          <main className="mx-auto flex w-full max-w-5xl flex-1 px-6 py-8">
            {children}
          </main>
          <footer className="border-t border-zinc-200 bg-white/80">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-xs text-zinc-500">
            <span>© {new Date().getFullYear()} Ceramics Store</span>
            <span>Content managed in Kontent.ai</span>
          </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
