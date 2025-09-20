import type { Metadata } from "next";
import "./globals.css";   // ✅ ab sahi path hai
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Intazar Khan Website",
  description: "Professional Next.js website structure for multinational requirements",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gray-900 text-white py-6 text-center">
          © {new Date().getFullYear()} Intazar Khan. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
