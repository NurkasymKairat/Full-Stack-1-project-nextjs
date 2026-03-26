<template>
  <div class="orders">
  <div class="container">
    <h2>История заказов</h2>
    <div v-if="loader" class="loader">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><radialGradient id="a4" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stop-color="#000000"></stop><stop offset=".3" stop-color="#000000" stop-opacity=".9"></stop><stop offset=".6" stop-color="#000000" stop-opacity=".6"></stop><stop offset=".8" stop-color="#000000" stop-opacity=".3"></stop><stop offset="1" stop-color="#000000" stop-opacity="0"></stop></radialGradient><circle transform-origin="center" fill="none" stroke="url(#a4)" stroke-width="15" stroke-linecap="round" stroke-dasharray="200 1000" stroke-dashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="2" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite"></animateTransform></circle><circle transform-origin="center" fill="none" opacity=".2" stroke="#000000" stroke-width="15" stroke-linecap="round" cx="100" cy="100" r="70"></circle></svg>

    </div>
    <div v-else-if="!orders || orders.length === 0" class="no-orders">Нет заказов</div>
    <div v-else class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-item">
        <div>Заказ #{{ order.id }}</div>
        <div>Сумма: {{ order.total }} тг</div>
        <div>Статус: {{ order.status }}</div>
        <div>Дата: {{ new Date(order.created_at).toLocaleDateString() }}</div>
        <div>Телефон: {{ order.phone }}</div>
        <div>Email: {{ order.email }}</div>
        <div v-for="item in order.items" :key="item.id" class="order-item-details">
          Продукт: {{ item.product_name }}, Кол-во: {{ item.quantity }}, Цена: {{ item.price }} тг
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "Orders",
  computed: {
    ...mapGetters("cart", ["orders", "loader"]),
  },
  methods: {
    ...mapActions("cart", ["fetchOrders"]),
  },
  mounted() {
    this.fetchOrders().then(() => {
      console.log('Fetched orders:', this.orders);
    }).catch(error => {
      console.error('Error fetching orders:', error);
    });
  },
};
</script>

<style scoped>
.orders {
  padding: 20px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-item {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 5px;
}

.order-item-details {
  margin-left: 20px;
}

.no-orders {
  text-align: center;
  color: #666;
}

.loader {
  text-align: center;
  padding: 20px;
  color: #666;
}
</style>