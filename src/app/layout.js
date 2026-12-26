import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Open Library Explorer",
  description: "Search and explore books with the Open Library API. Demo by Rached Chakchouk.",
  openGraph: {
    type: "website",
    url: "https://open-library-demo.onrender.com/",
    title: "Open Library Explorer: live demo",
    description: "Search and explore books. A project by Rached Chakchouk, Full Stack Java and Angular engineer.",
    images: [{ url: "https://rached-chakchouk.vercel.app/projects/vignette-open-library-explorer.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {/* Bandeau « Démo de Rached Chakchouk » avec le lien vers le portfolio */}
        <script src="/demo-bandeau.js" defer />
      </body>
    </html>
  );
}
