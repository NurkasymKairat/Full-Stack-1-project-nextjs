<template>
  <section class="cart">
    <div v-if="loader" class="loader">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><radialGradient id="a4" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stop-color="#000000"></stop><stop offset=".3" stop-color="#000000" stop-opacity=".9"></stop><stop offset=".6" stop-color="#000000" stop-opacity=".6"></stop><stop offset=".8" stop-color="#000000" stop-opacity=".3"></stop><stop offset="1" stop-color="#000000" stop-opacity="0"></stop></radialGradient><circle transform-origin="center" fill="none" stroke="url(#a4)" stroke-width="15" stroke-linecap="round" stroke-dasharray="200 1000" stroke-dashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="2" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite"></animateTransform></circle><circle transform-origin="center" fill="none" opacity=".2" stroke="#000000" stroke-width="15" stroke-linecap="round" cx="100" cy="100" r="70"></circle></svg>
    </div>
    <div class="container">
      <div class="cart_wrapper">
        <div class="cart_block">
          <div class="cart_text">
            <div class="cart_title">Продолжить покупки</div>
          </div>
          <div class="cart_descr">
            <div class="cart_subtitle">Корзина</div>
            <div class="cart_sub">
              В вашей корзине находится <span>{{ totalCart }}</span> вида товара
            </div>
          </div>
          <div class="cart_items">
            <TransitionGroup name="list">
              <div
                  v-for="(item, i) in productFilter"
                  :key="i"
                  class="cart_item"
              >
                <div class="cart_img">
                  <img :src="item.product.img" alt="" />
                </div>
                <div class="cart_item_info">
                  <div class="cart_item_title">{{ item.product.name }}</div>
                  <div class="cart_item_subtitle">{{ item.product.color }}</div>
                </div>
                <div class="cart_item_count">
                  <span>{{ item.quantity }}</span>
                  <div @click="decreaseTotals(item)" class="cart_item_counters">
                    <font-awesome-icon icon="fa-solid fa-angle-left" />
                  </div>
                  <div @click="increaseTotals(item)" class="cart_item_counters">
                    <font-awesome-icon icon="fa-solid fa-angle-right" />
                  </div>
                </div>
                <div class="cart_item_price">
                  {{ (parseFloat(item.product.price) * item.quantity) + "тг" }}
                </div>
                <div @click="deleteToCart(item)" class="cart_item_delete">
                  <font-awesome-icon icon="fa-solid fa-trash-can" />
                </div>
              </div>
            </TransitionGroup>
          </div>
        </div>

        <form v-if="totalCart > 0" class="cart_info" @submit.prevent="submitOrder">
          <div class="cart_card">
            <div class="cart_card_title">Контактные данные</div>
            <div class="cart_card_title cart_card_title_text">Наш менеджер свяжется с вами в течение часа!</div>
            <div class="cart_pay">
              <div class="cart_pay_item">
                <div class="cart_pay_title">Телефон</div>
                <input v-model="orderData.phone" required placeholder="+7 (XXX) XXX-XX-XX" type="tel" />
              </div>
              <div class="cart_pay_item">
                <div class="cart_pay_title">Email</div>
                <input v-model="orderData.email" required placeholder="example@email.com" type="email" />
              </div>
            </div>

            <div class="cart_check">
              <div class="cart_check_text">
                Общая сумма <span>{{ totalCartPrice }}тг</span>
              </div>
              <div class="cart_check_btn">
                <button type="submit" :disabled="loader">
                  <span>{{ totalCartPrice }}тг</span>
                  <span>Отправить заказ <font-awesome-icon icon="fa-solid fa-arrow-right" /></span>
                </button>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "CartPages",
  data() {
    return {
      orderData: {
        phone: '',
        email: '',
      },
    }
  },
  computed: {
    ...mapGetters("cart", ["allProduct", "allTotal", "loader"]),
    totalCart() {
      console.log('allProduct length:', this.allProduct);
      return this.allProduct.length;
    },
    totalCartPrice() {
      return this.allProduct.reduce((total, item) => {
        const price = parseFloat(item.product?.price) || 0;
        const quantity = parseInt(item.quantity) || 0;
        return total + (price * quantity);
      }, 0);
    },
    productFilter() {
      return this.allProduct;
    },
  },
  methods: {
    ...mapActions("cart", ["handleDelete", "updateCartItem", "fetchCart", "createOrder"]),
    async increaseTotals(item) {
      if (!item.id || !item.quantity) {
        console.error('Invalid item data:', item);
        return;
      }
      const newQty = item.quantity + 1;
      if (newQty <= 5) {
        await this.updateCartItem({ id: item.id, quantity: newQty });
        await this.fetchCart();
      }
    },
    async decreaseTotals(item) {
      if (!item.id || !item.quantity) {
        console.error('Invalid item data:', item);
        return;
      }
      const newQty = item.quantity - 1;
      if (newQty >= 1) {
        await this.updateCartItem({ id: item.id, quantity: newQty });
        await this.fetchCart();
      }
    },
    async deleteToCart(item) {
      await this.handleDelete(item.id);
      await this.fetchCart();
    },
    async submitOrder() {
      try {
        await this.createOrder(this.orderData);
        this.$router.push('/orders');
      } catch (error) {
        console.error("Ошибка при оформлении заказа:", error);
        alert("Ошибка при оформлении заказа");
      }
    },
  },
  mounted() {
    this.fetchCart().then(() => {
      console.log('Fetched allProduct:', this.allProduct);
    });
  },
};
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(50px);
}
</style>