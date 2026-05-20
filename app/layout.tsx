import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cognition — The World's First Virtual Software Engineer",
  description: "Devin by Cognition. Trade show microsite.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
