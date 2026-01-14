import { Geist, Geist_Mono, Press_Start_2P, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: "400",
})

const RobotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "Pokémon Dashboard",
  description: "Educational demo for Web Programming",
};

export default function RootLayout({ children }) {
  // Combine classes into a clean string without newlines
  const bodyClasses = [
    geistSans.variable,
    geistMono.variable,
    pressStart2P.variable,
    RobotoMono.variable,
    "antialiased"
  ].join(" ");

  return (
    <html lang="en">
      <body className={bodyClasses} suppressHydrationWarning >
        <Navbar />
        <main className="min-h-screen bg-gray-100 p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
