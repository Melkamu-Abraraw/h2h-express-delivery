import "../globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function CarrierLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
