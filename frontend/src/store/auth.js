import axios from 'axios'

export default {
    namespaced: true,

    state: () => ({
        user: null
    }),

    mutations: {
        SET_USER(state, user) {
            state.user = user
        },
        CLEAR_USER(state) {
            state.user = null
        }
    },

    actions: {
        async login({ dispatch }, credentials) {
            // получаем csrf cookie
            await axios.get('/sanctum/csrf-cookie')

            // отправляем запрос на логин
            await axios.post('/api/login', credentials)

            // загружаем пользователя
            await dispatch('fetchUser')
        },

        async register({ dispatch }, payload) {
            await axios.get('/sanctum/csrf-cookie')
            await axios.post('/api/register', payload)
            await dispatch('fetchUser')
        },

        async fetchUser({ commit }) {
            const response = await axios.get('/api/user')
            commit('SET_USER', response.data)
        },

        async logout({ commit }) {
            await axios.post('/api/logout')
            commit('CLEAR_USER')
        }
    },

    getters: {
        isAuthenticated: state => !!state.user,
        user: state => state.user
    }
}