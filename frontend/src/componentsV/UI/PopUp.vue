<template>
  <vue-final-modal
      @click-outside="close"
      @opened="handleOpen"
      @closed="handleClose"
      :clickToClose="false"
      :escToClose="false"
      overlay-transition="vfm-fade"
      content-transition="slide-fade"
      v-model="show_popup">
    <div class="modal-container">
      <button class="close" @click.prevent="$router.push('/')"></button>
      <slot></slot>
    </div>
  </vue-final-modal>
</template>

<script>
import {VueFinalModal} from "vue-final-modal";
import 'vue-final-modal/style.css';
export default {
  components: {VueFinalModal},
  props: {
    name: {
      required: true,
      type: String,
    },
    outside_click: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      show_popup: false,
    }
  },
  mounted() {
    if(this.show_popup && this.name === 'check-success') {
      this.metrics('event', 'check-success')
    }
  },
  methods: {
    close: function () {
      if (this.name !== 'age-filter') {
        this.show_popup = false
        this.$router.push('/')
      }
    },
    handleOpen: function () {
      document.documentElement.style.overflow = 'hidden';
      this.metrics('event',`popup-${this.name}-opened`)
    },
    handleClose: function () {
      document.documentElement.style.overflow = 'initial'
    },
    metrics: function (event, payload) {
      if (window.dataLayer){
        const data = {}
        data[event] = payload
        window.dataLayer.push(data)
      }
    },
  },
  watch: {
    '$route.params.name': {
      deep: true,
      handler: function (payload) {
        this.show_popup = payload === this.name
      }
    },
  }
}
</script>

<style>
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>