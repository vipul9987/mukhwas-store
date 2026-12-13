import type { Metadata } from "next";
import "@fontsource/epilogue/latin-800.css";
import "@fontsource/instrument-sans/latin-400.css";
import "@fontsource/instrument-sans/latin-600.css";
import "@fontsource/instrument-sans/latin-700.css";
import "./globals.css";

export const metadata: Metadata = { title: "Mukhwas Store", description: "Explore Indian mukhwas, tasting sets and gifts." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
