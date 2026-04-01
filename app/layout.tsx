import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LaunchScore",
  description: "Black-and-white premium Solana launch reliability scoreboard and readiness copilot demo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
