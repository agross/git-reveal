<script setup>
import { useNav } from '@slidev/client'

const {
  isPlaying, isPrintMode,
  hasLeft, hasRight, hasUp, hasDown,
  goLeft, goRight, goUp, goDown,
} = useNav()

const directions = [
  { name: 'left', label: 'Previous topic', available: hasLeft, go: goLeft },
  { name: 'right', label: 'Next topic', available: hasRight, go: goRight },
  { name: 'up', label: 'Previous slide in topic', available: hasUp, go: goUp },
  { name: 'down', label: 'Next slide in topic', available: hasDown, go: goDown },
]
</script>

<template>
  <nav v-if="isPlaying && !isPrintMode" class="slide-arrows" aria-label="Slide navigation">
    <button
      v-for="direction in directions"
      v-show="direction.available.value"
      :key="direction.name"
      type="button"
      :class="direction.name"
      :aria-label="direction.label"
      @click.stop="direction.go()"
    >
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M 23 3 L 8 18 L 23 33" fill="none" stroke="currentColor"
          stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </nav>
</template>

<style lang="postcss">
.slide-arrows {
  @apply absolute bottom-0 right-0 pointer-events-none;
  color: #003478;
  width: 124px;
  height: 124px;
  /* Keep the controls the same size as the player is resized. */
  transform: scale(calc(1 / var(--slidev-slide-scale))) translateY(var(--toolbar-offset, 0px));
  transform-origin: bottom right;

  button {
    @apply absolute pointer-events-auto cursor-pointer;
    width: 36px;
    height: 36px;
    opacity: .9;
    transition: opacity .2s ease;

    &:hover, &:focus-visible { opacity: 1; }
  }

  .left, .up { opacity: .3; }
  .left { left: 12px; top: 44px; }
  .right { right: 12px; top: 44px; rotate: 180deg; }
  .up { top: 12px; left: 44px; rotate: 90deg; }
  .down { bottom: 12px; left: 44px; rotate: -90deg; }

  @media print { display: none; }
}

#slideshow:has(.slidev-page-active .dark-slide) ~ .slide-arrows {
  color: white;
}

/* Slidev pins its toolbar across the bottom in portrait and editor modes. */
#slide-container:has(> .right-0 > nav) .slide-arrows {
  --toolbar-offset: -52px;

  @container (width < 640px) {
    --toolbar-offset: -96px;
  }
}
</style>
