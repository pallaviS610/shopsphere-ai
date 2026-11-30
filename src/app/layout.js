
import "./globals.css";
import Providers from "../components/providers";
import Header from "../layouts/Header";

export const metadata = {
  title: "ShopSphere AI",
  description: "Your personalized AI-powered shopping experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
