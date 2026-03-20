import "./globals.css";
import Header from "../components/header";
import Navbar from "../components/navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />

        {children}
      </body>
    </html>
  );
}
