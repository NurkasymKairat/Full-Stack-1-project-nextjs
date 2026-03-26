
<template>
  <div id="catalog" class="products">
    <div class="container">
      <div class="products_info">
        <div class="products_title">Каталог товаров</div>
        <div class="products_tabs">
          <a
            v-for="(tab, index) in tabs"
            :key="index"
            :class="{ products_acitve: activeTab === index }"
            @click="
              activeTab = index;
              removeActiveClass(index - 1);
            "
            >{{ tab }}</a
          >
        </div>
      </div>

      <CatalogApp :product="listItems()"></CatalogApp>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import CatalogApp from "../CatalogApp.vue";
import {mapGetters} from "vuex";

export default {
  name: "AllCatalog",
  components: {
    CatalogApp,
  },
  data() {
    return {
      activeTab: 0,
      tabs: ["Все", "Телефоны", "Дроны", "Айпады", "Часы"],
    };
  },

  async mounted() {
    try {
      this.$store.commit("AllProducts/setLoadesh", true);
      const res = await axios.get("http://localhost:9000/api/products");
      this.$store.commit("AllProducts/setItems", res.data);
      // localStorage.setItem("allProduct", JSON.stringify(res.data));
      console.log("✅ Items loaded:", res.data);
    } catch (err) {
      console.error(" Error loading products:", err);
    } finally {
      this.$store.commit("AllProducts/setLoadesh", false);
    }
  },

  computed: {
    ...mapGetters("AllProducts", ["loadesh"]),
    items() {
      return this.$store.state.AllProducts.items;
    },
    filterdAllItem() {
      return this.items.sort(() => Math.random() - 0.5);
    },
    phoneItems() {
      return this.items.filter((item) => item.id <= 5);
    },
    dronesItems() {
      return this.items.filter((item) => item.id > 5 && item.id < 10);
    },
    ipadsItems() {
      return this.items.filter((item) => item.id > 9 && item.id < 13);
    },
    watchesItems() {
      return this.items.filter((item) => item.id > 12);
    },
  },
  methods: {
    removeActiveClass(index) {
      const tabs = document.querySelectorAll(".products_tabs a");
      Array.from(tabs).forEach((tab, i) => {
        if (tab.classList.contains("products_acitve") && i !== index) {
          tab.classList.remove("products_acitve");
        }
      });
    },
    listItems() {
      const list = this.activeTab == 0
          ? this.filterdAllItem
          : this.activeTab == 1
              ? this.phoneItems
              : this.activeTab == 2
                  ? this.dronesItems
                  : this.activeTab == 3
                      ? this.ipadsItems
                      : this.watchesItems;

      console.log("listItems", list);
      return list;
    }
  },
};
</script>

<style lang="scss">
.fade-enter-active {
  opacity: 1;
}
.fade-leave-active {
  transition: opacity 1s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
