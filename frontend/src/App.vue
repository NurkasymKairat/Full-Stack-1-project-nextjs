<template>
  <NavbarApp></NavbarApp>
  <router-view></router-view>
</template>
<script>
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'App',
  computed: {
    ...mapGetters('cart', ['allProduct']),
  },
  methods: {
    ...mapActions('cart', ['setAllProduct']),
  },
 async mounted() {
   // try {
   //   const response = await axios.get('/api/user', { withCredentials: true })
   //   console.log('Авторизован как:', response.data)
   //   // Можно записать в localStorage или показать в UI
   //   localStorage.setItem('user', JSON.stringify(response.data))
   // } catch (error) {
   //   console.log('❌ Пользователь не авторизован')
   //   localStorage.removeItem('user')
   // }
   //
   //  if (localStorage.getItem("allProduct")) {
   //    // const allProduct = JSON.parse(localStorage.getItem("allProduct"))
   //    // this.setAllProduct(allProduct)
   //  }
  }
}
</script>
