import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/page";
import LoginPage from "../pages/auth/login/page";
import { AuthLayout, MainLayout } from "@/pages/auth/layout";
import { RequireAuth } from "@/components/requireAuth";
import NotFound from "@/pages/notFound/page";
import ProductsPage from "@/pages/products/page";
import Details from "@/pages/products/details/page";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:product_id" element={<Details />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* signup */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
