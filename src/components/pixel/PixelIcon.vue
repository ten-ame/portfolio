<template>
  <svg
    :width="size"
    :height="size"
    :viewBox="icon.viewBox"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    <path :fill="color" :d="icon.d" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { icons } from '@/data/sprites'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 16 },
  color: { type: String, default: 'currentColor' },
})

const icon = computed(() => icons[props.name])
</script>
