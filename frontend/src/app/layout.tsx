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
  title: "Bobobox Unit Dashboard",
  description: "Manage your Bobobox units efficiently",
};

const Header = () => (
  <header style={{ 
    backgroundColor: 'white', 
    padding: '1rem 2rem', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    borderBottom: '3px solid var(--primary-color)'
  }}>
    <h1 style={{ margin: 0, border: 'none', fontSize: '1.5rem' }}>Bobobox Dashboard</h1>
  </header>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Header />
        {children}
      </body>
    </html>
  );
}
