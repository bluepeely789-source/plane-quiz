import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "The Plane Quiz | Hard Mode", description: "A hard aviation quiz about aircraft, airports and flying." };

export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="en"><body>{children}</body></html>; }
