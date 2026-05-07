import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Cohort Progress Tracker",
  description: "Track startup metrics against cohort benchmarks. Compare your KPIs against industry peers and get alerted when you fall behind."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="98d64ae4-4474-4442-b75b-621690fd12dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
