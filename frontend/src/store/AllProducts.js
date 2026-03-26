import axios from 'axios';

export const AllProducts = {
  namespaced: true,
  state: {
    items: [],
    loadesh: false,
  },
  getters: {
    items: (state) => state.items,
    loadesh: (state) => state.loadesh,
  },
  mutations: {
    setItems(state, items) {
      state.items = items;
    },
    updateTotals(state, { productId, newTotals }) {
      const product = state.items.find((item) => item.id === productId);
      if (product) {
        product.totals = newTotals;
      }
    },
    setLoadesh(state, load) {
      state.loadesh = load;
    }
  },
  actions: {
    async fetchAllProducts({ commit }) {
      commit("setLoadesh", true);
      try {
        const response = await axios.get('/api/products');
        console.log(response.data)
        commit('setItems', response.data);
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error);
      } finally {
        commit("setLoadesh", false);
      }
    },

    async updateTotals({ commit }, { productId, newTotals }) {
      commit('updateTotals', { productId, newTotals });
      commit("setLoadesh", true);
      try {
        await axios.put(`/api/products/${productId}/totals`, {
          totals: newTotals,
        });
      } catch (error) {
        console.error('Ошибка обновления totals:', error);
      } finally {
        commit("setLoadesh", false);
      }
    },
  },
};
