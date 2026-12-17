import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingCartBar } from "@/components/FloatingCartBar";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Lorensbakery — Bread and Cake | Katalog Resmi & Pemesanan WhatsApp",
  description:
    "Website resmi Lorensbakery (PT Lorens Group Indonesia). Roti fresh harian, kue tart custom, hampers eksklusif, dan Lorens Coffee di 12 outlet Tangerang Selatan, Depok, dan Bogor.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCartBar />
        </StoreProvider>
      </body>
    </html>
  );
}
