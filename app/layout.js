// app/layout.js
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-800">
        <Header />
        {children} {/* Les animations seront gérées dans les pages */}
        <Footer />
      </body>
    </html>
  );
}
