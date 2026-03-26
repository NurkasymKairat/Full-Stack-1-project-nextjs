import axios from "axios";
axios.defaults.baseURL = 'http://localhost:9000';
axios.defaults.withCredentials = true;

export const cart = {
  namespaced: true,
  state: {
    allProduct: [],
    btnCart: true,
    loader: false,
    orders: [],
  },
  getters: {
    allProduct: (state) => state.allProduct,
    btnCart: (state) => state.btnCart,
    loader: (state) => state.loader,
    orders: (state) => state.orders,
  },
  mutations: {
    setAllProduct(state, payload) {
      state.allProduct = payload;
      localStorage.setItem("allProduct", JSON.stringify(state.allProduct));
    },
    addProductCart(state, item) {
      state.allProduct.push(item);
      localStorage.setItem("allProduct", JSON.stringify(state.allProduct));
    },
    handleDelete(state, id) {
      state.allProduct = state.allProduct.filter((product) => product.id !== id);
      localStorage.setItem("allProduct", JSON.stringify(state.allProduct));
    },
    updateProductQuantity(state, { id, quantity }) {
      state.allProduct = state.allProduct.map((product) => {
        if (product.id === id) {
          product.quantity = quantity;
        }
        return product;
      });
      localStorage.setItem("allProduct", JSON.stringify(state.allProduct));
    },
    setLoader(state, value) {
      state.loader = value;
    },
    setOrders(state, payload) {
      state.orders = payload; // Прямое присваивание
      console.log('Orders updated in mutation:', state.orders); // Отладка
    },
  },
  actions: {
    async fetchCart({ commit }) {
      try {
        commit("setLoader", true);
        await axios.get('/sanctum/csrf-cookie');

        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];

        const response = await axios.get('/api/cart', {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          },
          withCredentials: true,
        });

        commit("setAllProduct", response.data);
      } catch (error) {
        console.error("Ошибка при fetchCart:", error);
      } finally {
        commit("setLoader", false); // Выключаем loader после запроса (успешного или с ошибкой)
      }
    },

    async addProductCart({ dispatch, commit }, { productId, quantity = 1 }) {
      try {
        commit("setLoader", true); // Включаем loader
        await axios.get('/sanctum/csrf-cookie');

        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];

        await axios.post('/api/cart', {
          product_id: productId,
          quantity,
        }, {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          },
          withCredentials: true,
        });

        await dispatch("fetchCart");
      } catch (error) {
        console.error("Ошибка при addProductCart:", error);
      } finally {
        commit("setLoader", false);
      }
    },

    async handleDelete({ dispatch, commit }, id) {
      try {
        commit("setLoader", true); // Включаем loader
        await axios.get('/sanctum/csrf-cookie');

        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];

        await axios.delete(`/api/cart/${id}`, {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          },
          withCredentials: true,
        });

        await dispatch("fetchCart");
      } catch (error) {
        console.error("Ошибка при handleDelete:", error);
      } finally {
        commit("setLoader", false);
      }
    },

    async updateCartItem({ dispatch, commit }, { id, quantity }) {
      try {
        commit("setLoader", true);
        await axios.get('/sanctum/csrf-cookie');

        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];

        await axios.put(`/api/cart/${id}`, {
          quantity,
        }, {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          },
          withCredentials: true,
        });

        await dispatch("fetchCart");
      } catch (error) {
        console.error("Ошибка при updateCartItem:", error);
      } finally {
        commit("setLoader", false);
      }
    },
    async fetchOrders({ commit }) {
      try {
        console.log('Fetching orders...');
        commit("setLoader", true);
        await axios.get('/sanctum/csrf-cookie');
        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];
        console.log('CSRF Token:', csrfToken);
        const response = await axios.get('/api/orders', {
          headers: { 'X-XSRF-TOKEN': decodeURIComponent(csrfToken) },
          withCredentials: true,
        });
        console.log('Orders fetched, response data:', response.data);
        commit("setOrders", response.data);
      } catch (error) {
        console.error("Ошибка при fetchOrders:", error.response ? error.response.data : error);
      } finally {
        commit("setLoader", false);
      }
    },
    async createOrder({ commit, dispatch }, orderData) {
        try {
          commit("setLoader", true);
          await axios.get('/sanctum/csrf-cookie');
          const csrfToken = document.cookie
              .split('; ')
              .find(row => row.startsWith('XSRF-TOKEN='))
              ?.split('=')[1];
          const response = await axios.post('/api/orders', orderData, {
            headers: { 'X-XSRF-TOKEN': decodeURIComponent(csrfToken) },
            withCredentials: true,
          });
          await dispatch("fetchOrders"); // Обновляем список заказов
          await dispatch("fetchCart"); // Очищаем корзину
          return response.data;
        } catch (error) {
          console.error("Ошибка при createOrder:", error);
          throw error;
        } finally {
          commit("setLoader", false);
        }
    },
  },
};