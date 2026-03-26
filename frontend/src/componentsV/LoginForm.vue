<script>
import axios from 'axios';

export default {
  name: "LoginForm",
  data() {
    return {
      email: "",
      password: "",
      errors: {},
      loading: false,
    };
  },
  methods: {
    async login() {
      this.errors = {};

      if (!this.email) this.errors.email = ["Почта обязательна"];
      if (!this.password) this.errors.password = ["Пароль обязателен"];
      if (Object.keys(this.errors).length > 0) return;

      this.loading = true;

      try {
        await axios.get('/sanctum/csrf-cookie');

        const csrfToken = document.cookie
            .split('; ')
            .find(row => row.startsWith('XSRF-TOKEN='))
            ?.split('=')[1];

        await axios.post('/api/login', {
          email: this.email,
          password: this.password,
        }, {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          }
        });

        const response = await axios.get("/api/user");

        console.log("Успешный вход:", response.data);

        this.$router.push({params: { name: "login-success" } });

      } catch (error) {
        if (error.response?.status === 422) {
          this.errors = error.response.data.errors;
        } else if (error.response?.status === 401) {
          this.errors.email = ["Неверный логин или пароль"];
        } else {
          console.error("Ошибка авторизации:", error);
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<template>
  <div class="form">
    <div class="form_title">
      Войти
    </div>
    <form @submit.prevent="login" class="form_wrapper">
      <div class="form-group">
        <input v-model="email" placeholder="Введите почту" type="email" />
        <div v-if="errors.email" class="error">{{ errors.email[0] }}</div>
      </div>
      <div class="form-group">
        <input v-model="password" placeholder="Пароль" type="password" />
        <div v-if="errors.password" class="error">{{ errors.password[0] }}</div>
      </div>
      <div class="form-group">
        <button type="submit">
          <span>{{ loading ? 'Входим...' : 'Войти' }}</span>
        </button>
      </div>
  <div>
    <a @click="$router.push({ params: { name: 'register' } })" class="not-register">
      Не зарегистрированы?
    </a>
  </div>
    </form>
  </div>
</template>

<style scoped lang="scss">

</style>