import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Fashionly — Shop Men, Women & Kids Fashion Online",
  description:
    "Fashionly is your one-stop fashion destination for Men, Women and Kids. Discover trending styles, ethnic wear, footwear and more.",
  keywords: ["Fashionly", "fashion", "online shopping", "men", "women", "kids", "clothing"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
