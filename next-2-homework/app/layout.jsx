import "./globals.css";
import Header from "./header/Header";

export const metadata = {
  title: "Next 2 Homework",
  description: "Navigation, Dynamic Routes, Errors, and NotFound",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
