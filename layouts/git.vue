<script setup>
import { onMounted, ref } from 'vue'

const slide = ref()
onMounted(() => {
  if (slide.value.querySelector('.twitter-tweet, .twitter-video'))
    window.twttr?.widgets?.load(slide.value)

  for (const block of slide.value.querySelectorAll('pre.badge')) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = block.dataset.badgeOn
    button.addEventListener('click', () => {
      const legacy = block.classList.toggle('alt')
      button.textContent = legacy ? block.dataset.badge : block.dataset.badgeOn
    })
    block.append(button)
  }
})
</script>

<template>
  <div ref="slide" class="slidev-layout git">
    <slot />
  </div>
</template>
