import type { Metadata } from "next";
import { Inter, Rubik_Mono_One } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const rubikMono = Rubik_Mono_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rubik-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Wrivoo",
    template: "%s | Wrivoo",
  },
  description:
    "",
  metadataBase: new URL("https://wrivoo.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${rubikMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
