import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Judoclub Goshin Sint-Amandsberg",
    template: "%s · Judoclub Goshin",
  },
  description:
    "Judoclub Goshin vzw in Sint-Amandsberg (Gent) biedt recreatief en competitief judo aan voor iedereen tussen 6 en 99 jaar. Trainingen op maandag en donderdag.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-judo-ink">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
