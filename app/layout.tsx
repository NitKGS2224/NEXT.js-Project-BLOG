import type { ReactNode } from "react";
import Navigation from "./components/Navigation";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Next.js Blog",
  description: "Learning Next.js with a simple blog",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
