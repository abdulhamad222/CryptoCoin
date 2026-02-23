import Navbar from "@/components/navbar";
import "./globals.css";

export const metadata = {
  title: "CateCoin",
  description: "This is a clone of a coin.It's not a real coin that exist just a clone.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        < Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}
