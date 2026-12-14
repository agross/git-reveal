<script setup>
import { useNav } from '@slidev/client'
import { ref, watch } from 'vue'

// A topic jump can skip several slides. Compare the actual endpoints.
const { currentSlideRoute } = useNav()
const vertical = ref(false)
watch(currentSlideRoute, (to, from) => {
  vertical.value = to.meta.slide.gridCol === from.meta.slide.gridCol
})
</script>

<template>
  <span v-if="vertical" hidden class="vertical-transition" />
</template>

<style lang="postcss">
.vertical-transition ~ #slideshow {
  .slide-left-enter-from, .slide-right-leave-to {
    translate: 0 100%;
  }

  .slide-left-leave-to, .slide-right-enter-from {
    translate: 0 -100%;
  }
}
</style>
