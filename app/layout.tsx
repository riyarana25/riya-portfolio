import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Riya Rana | Software engineer, backend and scalable systems",
  description:
    "Portfolio of Riya Rana: two Amazon SDE internships, a production RAG service over 209K tickets, a from-scratch CRDT editor, and a competitive programming record.",
};
export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800;900&family=Poppins:wght@400;500;600&family=Caveat:wght@600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
