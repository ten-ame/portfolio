<template>
  <svg
    :width="width"
    :height="h"
    :viewBox="sprite.viewBox"
    shape-rendering="crispEdges"
    v-bind="label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' }"
  >
    <g class="cat">
      <path v-for="(p, i) in sprite.base" :key="'b' + i" :fill="p.fill" :d="p.d" />
      <g v-if="sprite.fa" class="fa">
        <path v-for="(p, i) in sprite.fa" :key="'a' + i" :fill="p.fill" :d="p.d" />
      </g>
      <g v-if="sprite.fb" class="fb">
        <path v-for="(p, i) in sprite.fb" :key="'f' + i" :fill="p.fill" :d="p.d" />
      </g>
      <path v-for="(p, i) in sprite.after || []" :key="'x' + i" :fill="p.fill" :d="p.d" />
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { sprites } from '@/data/sprites'

const props = defineProps({
  name: { type: String, required: true },
  width: { type: [Number, String], default: 48 },
  height: { type: [Number, String], default: null },
  // 指定すると role="img" で読み上げる。なければ装飾として隠す
  label: { type: String, default: '' },
})

const sprite = computed(() => sprites[props.name])
const h = computed(() => {
  if (props.height) return props.height
  const [, , vw, vh] = sprite.value.viewBox.split(' ').map(Number)
  return Math.round((Number(props.width) * vh) / vw)
})
</script>
