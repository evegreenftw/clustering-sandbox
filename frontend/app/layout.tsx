import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Clustering Sandbox - Explore ML Clustering Algorithms",
  description: "Interactive web application for exploring and comparing clustering algorithms with real-time visualization and parameter tuning.",
  keywords: ["clustering", "machine learning", "k-means", "dbscan", "hdbscan", "gmm", "data science"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
