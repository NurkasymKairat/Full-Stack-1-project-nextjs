<template>
  <section class="admin">
    <div class="container">
      <div class="admin_title">
        <h1>Admin Panel</h1>
      </div>
      <div class="admin_wrapper">
        <div class="admin_product">
          16 продуктов
        </div>
      </div>
    </div>
  </section>
</template>

<script>
  import {mapActions} from "vuex";
  import {AllProducts} from "@/store/AllProducts";

  export default {
    name: "AdminPage",
    data() {
      return {
        // switch: true,
      }
    },
    methods: {
      getAllElements() {
        return AllProducts.getters.items();
      }
    },
    mounted() {

    }
  }
</script>

<style lang="scss">

</style>