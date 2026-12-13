import { Instrument_Serif, Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import "./globals.css";

// -------------------- START: Font Setup --------------------
const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// -------------------- END: Font Setup --------------------

export const metadata = { title: "lumé. — Quiet luxury, everyday wear" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${instrument.variable} ${inter.variable} bg-cream font-sans text-ink antialiased`}
      >
        {/* ==================== START: Global Layout ==================== */}
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
        {/* ==================== END: Global Layout ==================== */}
      </body>
    </html>
  );
}
