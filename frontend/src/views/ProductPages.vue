<template>
  <section class="product">
    <div v-if="getLoader" class="loader">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><radialGradient id="a4" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stop-color="#000000"></stop><stop offset=".3" stop-color="#000000" stop-opacity=".9"></stop><stop offset=".6" stop-color="#000000" stop-opacity=".6"></stop><stop offset=".8" stop-color="#000000" stop-opacity=".3"></stop><stop offset="1" stop-color="#000000" stop-opacity="0"></stop></radialGradient><circle transform-origin="center" fill="none" stroke="url(#a4)" stroke-width="15" stroke-linecap="round" stroke-dasharray="200 1000" stroke-dashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="2" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite"></animateTransform></circle><circle transform-origin="center" fill="none" opacity=".2" stroke="#000000" stroke-width="15" stroke-linecap="round" cx="100" cy="100" r="70"></circle></svg>
    </div>
    <div class="container">
      <div class="product_wrapper">
        <CatalogApp :links="link" :product="products">
          <router-link style="text-decoration: none" to="/">Назад</router-link>
        </CatalogApp>

        <div class="product_card">
          <div class="product_title">{{ productTitle }}</div>
          <div class="product_img">
            <img :src="productImg" alt="" />
          </div>

          <div class="product_info">
            <div class="product_price">{{ productPrice }} тг</div>
            <button @click="decreaseTotal">
              <font-awesome-icon icon="fa-solid fa-angle-left" />
            </button>
            <input type="number" @input="limitValue" v-model="quantity" />
            <button @click="increaseTotal">
              <font-awesome-icon icon="fa-solid fa-angle-right" />
            </button>
          </div>

          <div class="product_descr">Бесплатная доставка в Алмату</div>

          <button v-if="btnTrue" @click="addToCart" class="product_cart">
            Добавить в корзину
          </button>
          <button v-else @click="removeFromCart" class="product_cart">
            Удалить из корзины
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import CatalogApp from "@/componentsV/CatalogApp.vue";
import { mapGetters, mapActions } from "vuex";

export default {
  name: "ProductPages",
  components: { CatalogApp },
  data() {
    return {
      lud: false,
      link: false,
      quantity: 1,
    };
  },
  computed: {
    ...mapGetters("cart", ["allProduct"]),

    id() {
      return parseInt(this.$route.params.id); // убедимся, что число
    },

    products() {
      return this.$store.state.AllProducts.items.filter(
          (item) => item.id === this.id
      );
    },

    productDetails() {
      return this.products[0] || {};
    },

    productTitle() {
      return this.productDetails.name;
    },

    productImg() {
      return this.productDetails.img;
    },

    productPrice() {
      return this.productDetails.price;
    },

    getLoader() {
      return this.loader()
    },

    btnTrue() {
      return !this.allProduct.some((item) => item.product_id == this.id);
    },
  },
  methods: {
    ...mapGetters("cart", ["loader"]),
    ...mapActions("cart", ["addProductCart", "handleDelete", "updateCartItem", "fetchCart"]),

    limitValue(event) {
      let value = parseInt(event.target.value);
      if (value > 5) value = 5;
      if (value < 1 || isNaN(value)) value = 1;
      this.quantity = value;
    },

    increaseTotal() {
      if (this.quantity < 5) this.quantity++;
    },

    decreaseTotal() {
      if (this.quantity > 1) this.quantity--;
    },

    async addToCart() {
      await this.addProductCart({ productId: this.id, quantity: this.quantity });
      await this.fetchCart();
      this.quantity = 1;
    },

    async removeFromCart() {
      const cartItem = this.allProduct.find(
          (item) => item.product_id == this.id
      );
      if (cartItem) {
        await this.handleDelete(cartItem.id);
        await this.fetchCart();
      }
    },
  },

  mounted() {
    this.fetchCart();
    console.log(this.loader())
  },
};
</script>
<style lang="scss">
.product {
  &_wrapper {
    display: flex;
    justify-content: space-around;
  }

  &_card {
    margin-top: 2rem;

    text-align: center;
    width: 20rem;
    background-color: #fff;
  }

  &_title {
    font-weight: 700;
    font-size: 2rem;
  }

  &_info {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 77px;
    height: 38px;
    margin: 0 auto;
    input {
      text-align: center;
      width: 2rem;
      outline: none;
      border: none;
    }

    button {
      outline: none;
      background: none;
      border: none;
      font-size: 1rem;
      cursor: pointer;
    }
  }

  &_price {
    margin-right: 1rem;
    font-weight: 900;
  }

  &_descr {
    margin-top: 1rem;
    font-weight: 500;
    margin-bottom: 1rem;
  }

  &_cart {
    outline: none;
    border: none;
    font-size: 1rem;
    cursor: pointer;
    font-weight: 700;
    font-size: 11px;
    background-color: rgba(255, 255, 255, 0);
    outline: none;
    border: 1px solid #eb2d66;
    color: #eb2d66;
    padding: 10px;
    cursor: pointer;
    transition: 0.2s linear;
    &:hover {
      background-color: #eb2d66;
      color: #fff;
    }
  }

  @media (max-width: 720px) {
    .product {
      &_wrapper {
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }

      &_card {
        margin-bottom: 2rem;
        margin-top: 0;
      }
    }
  }
}
</style>
