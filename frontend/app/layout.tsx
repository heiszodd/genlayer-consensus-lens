import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Consensus Lens — GenLayer", description: "Source-grounded AI verification powered by a GenLayer Intelligent Contract." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
