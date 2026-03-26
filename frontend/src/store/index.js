import { createStore } from "vuex";
import { BurgersModule } from "./BurgersModule";
import { SlidesModule } from "./SlidesModule";
import { AllProducts } from "./AllProducts";
import { CatalogFilter } from "./Catalog";
import { product } from "./product";
import { cart } from "./cart";
import auth from "./auth";
export default createStore({
  modules: {
    BurgersModule,
    SlidesModule,
    AllProducts,
    CatalogFilter,
    product,
    cart,
    auth,
  },
});
