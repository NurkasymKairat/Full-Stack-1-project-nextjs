import "./styles/style.scss";
import "@uploadthing/react/styles.css";
import Navbar from "./components/Navbar";
import { CartProvider } from "./lib/CartContext";
import { AuthProvider } from "./lib/AuthContext";
import { ProductsProvider } from "./lib/ProductsContext";

export const metadata = {
  title: "Гаджетариум",
  description: "Магазин цифровых устройств - яркие гаджеты на любой вкус",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <AuthProvider>
          <ProductsProvider>
            <CartProvider>
              <Navbar />
              {children}
            </CartProvider>
          </ProductsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
