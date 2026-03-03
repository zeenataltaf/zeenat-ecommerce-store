import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Simple E-Commerce",
  description: "Basic ecommerce project using Next.js and Prisma",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800">
        <nav className="bg-black text-white p-4 flex justify-between">
          <h1 className="font-bold text-lg">My Store</h1>
          <div className="space-x-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/admin" className="hover:underline">
              Admin
            </Link>
          </div>
        </nav>

        <main className="min-h-screen p-6">
          {children}
        </main>

        <footer className="bg-black text-white text-center p-4">
          © 2026 My Store
        </footer>
      </body>
    </html>
  );
}