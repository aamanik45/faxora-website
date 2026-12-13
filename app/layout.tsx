import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FAXORA — Digital experiences that move you forward",
  description: "FAXORA is an independent digital studio building thoughtful websites, mobile applications and useful digital products for ambitious businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
