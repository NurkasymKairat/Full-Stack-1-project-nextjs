<script>
import axios from 'axios';
axios.defaults.baseURL = "http://localhost:9000";
axios.defaults.withCredentials = true;
export default {
  name: "RegisterForm",
  data() {
    return {
      name: "",
      email: "",
      password: "",
      errors: {},
      loading: false,
    };
  },

  methods: {
    async register() {
      this.errors = {};

      if (!this.name) this.errors.name = ["Имя обязательно"];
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

        await axios.post('/api/register', {
          name: this.name,
          email: this.email,
          password: this.password,
        }, {
          headers: {
            'X-XSRF-TOKEN': decodeURIComponent(csrfToken),
          }
        });

        const response = await axios.get("/api/user");
        console.log("Успешная регистрация:", response.data);

        this.$router.push({params: { name: "register-success" } });

      } catch (error) {
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors;
        } else if (error.response?.data?.message) {
          this.errors = { email: [error.response.data.message] };
        } else {
          console.error("Ошибка регистрации:", error);
        }
      } finally {
        this.loading = false;
      }
    }
  },
};
</script>


<template>
  <div class="form">
    <div class="form_title">Регистрация</div>
    <form @submit.prevent="register" class="form_wrapper">
      <div class="form-group">
        <input v-model="name" name="name" placeholder="Имя" type="text" />
        <div v-if="errors.name" class="error">{{ errors.name[0] }}</div>
      </div>

      <div class="form-group">
        <input v-model="email" name="email" placeholder="Введите почту" type="email" />
        <div v-if="errors.email" class="error">{{ errors.email[0] }}</div>
      </div>

      <div class="form-group">
        <input v-model="password" name="password" placeholder="Пароль" type="password" />
        <div v-if="errors.password" class="error">{{ errors.password[0] }}</div>
      </div>

      <div class="form-group">

        <button type="submit">
          <span>{{ loading ? 'Регистрируем...' : 'Зарегистрироваться' }}</span>
        </button>
      </div>

     <div>
       <a class="not-register" @click="$router.push({ params: { name: 'sign' } })">
         Уже зарегистрированы?
       </a>
     </div>
    </form>
  </div>
</template>

<style scoped lang="scss">

</style>
