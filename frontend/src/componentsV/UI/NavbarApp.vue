<template>
  <header class="header">
    <div class="container">
      <div class="header_wrapper">
        <div class="header_loga">
          <router-link to="/">
            <img src="@/assets/icons/Лого.svg" alt="" />
          </router-link>
        </div>
        <div
          ref="headerTarget"
          :class="{ header_nav_active: burgers }"
          class="header_nav"
        >
          <nav class="nav">
            <router-link :to="{ name: 'phone' }" @click="closeBurgers"
              >Телефоны</router-link
            >
            <router-link :to="{ name: 'ipad' }" @click="closeBurgers"
              >Планшеты</router-link
            >
            <router-link :to="{ name: 'watch' }" @click="closeBurgers"
              >Часы</router-link
            >
            <router-link :to="{ name: 'drone' }" href="#" @click="closeBurgers"
              >Дроны</router-link
            >
            <a @click="dialog = true" v-show="burgers">Заказать звонок</a>
            <router-link
              @click="closeBurgers"
              :to="{ name: 'cart' }"
              v-show="burgers"
              >Корзина</router-link
            >
          </nav>
        </div>
        <div class="header_tel">
          <div v-if="isAuth" class="user-block">
            <a
                v-if="isAuth && user.role === 'admin'"
                href="http://localhost:9000/dashboard"
                target="_blank"
                class="admin-link"
            >
              Админка
            </a>

            <span v-show="user.role !== 'admin'">{{ user.name }}</span>
            <a @click="logout">Выйти</a>
          </div>
          <a v-else @click="$router.push({ params: { name: 'sign' } })">Войти</a>
        </div>
        <pop-up name="sign">
          <login-form></login-form>
        </pop-up>
        <pop-up name="register">
          <register-form></register-form>
        </pop-up>
        <pop-up name="register-success">
          <final-modal>
            <span class="title-success">
              Регистрация прошла успешно!
            </span>
          </final-modal>
        </pop-up>
        <pop-up name="login-success">
          <final-modal>
            <span class="title-success">Авторизация прошла успешно!</span>
          </final-modal>
        </pop-up>
<!--        <div class="header_btn">-->
<!--          <button @click="dialog = true">Заказать звонок</button>-->
<!--        </div>-->
        <CartApp></CartApp>
        <div
          @click="openBurgers"
          :class="{ burger_active: burgers }"
          class="burger"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <main class="modal">
        <v-dialog
          transition="dialog-bottom-transition"
          v-model="dialog"
          width="auto"
        >
          <v-card>
            <div class="modal__content">
              <form action="#">
                <div @click="dialog = false" data-close class="modal__close">
                  &times;
                </div>
                <div class="modal__title">
                  Мы свяжемся с вами как можно быстрее!
                </div>
                <input
                  required
                  placeholder="Ваше имя"
                  name="name"
                  type="text"
                  class="modal__input"
                />
                <input
                  required
                  placeholder="Ваш номер телефона"
                  name="phone"
                  type="phone"
                  class="modal__input"
                />
                <button class="modal_btn">Перезвоните мне</button>
              </form>
            </div>
          </v-card>
        </v-dialog>
      </main>
    </div>
  </header>
</template>

<script>
import axios from 'axios';
import CartApp from "../CartApp.vue";
import PopUp from "@/componentsV/UI/PopUp.vue";
import LoginForm from "@/componentsV/LoginForm.vue";
import RegisterForm from "@/componentsV/RegisterForm.vue";
import FinalModal from "@/componentsV/FinalModal.vue";

export default {
  name: "NavbarApp",
  data() {
    return {
      dialog: false,
      isAuth: false,
      user: {},
    };
  },
  components: {
    FinalModal,
    RegisterForm,
    LoginForm,
    PopUp,
    CartApp,
  },
  computed: {
    burgers() {
      return this.$store.getters.burgers;
    },
    tellCall() {
      return this.$store.getters.tellCall;
    },
  },
  methods: {
    openBurgers() {
      this.$store.commit('openBurgers');
    },
    closeBurgers() {
      this.$store.commit('closeBurgers');
    },

    async fetchUser() {
      try {
        const response = await axios.get('/api/user', { withCredentials: true });
        this.user = response.data;
        this.isAuth = true;
        localStorage.setItem('user', JSON.stringify(this.user));
        localStorage.setItem('isAuth', 'true');
        console.log('USER from backend:', response.data);
      } catch (e) {
        this.user = {};
        this.isAuth = false;
        localStorage.removeItem('user');
        localStorage.removeItem('isAuth');
      }
    },

    async logout() {
      try {
        await axios.post('/api/logout', {}, { withCredentials: true });
      } catch (e) {
        console.error('Ошибка выхода:', e);
      } finally {
        this.user = {};
        this.isAuth = false;
        localStorage.removeItem('user');
        localStorage.removeItem('isAuth');
      }
    },
  },

  mounted() {
    const savedAuth = localStorage.getItem('isAuth');
    const savedUser = localStorage.getItem('user');

    this.isAuth = savedAuth === 'true';
    this.user = savedUser ? JSON.parse(savedUser) : {};

    console.log(this.isAuth);
    this.fetchUser();
  }
};
</script>


