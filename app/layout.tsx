import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedRefill Optimizer – Find the Cheapest Pharmacy for Your Prescriptions",
  description: "Compare prescription prices across local and online pharmacies. Get alerts for optimal refill timing and save money on every medication."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4bf22848-8f69-45cb-a0ef-498273b35f52"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
