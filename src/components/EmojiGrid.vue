<template>
  <div class="emoji-grid">
    <div class="controls" v-if="showControls">
      <label>缩放: <input type="range" min="0.3" max="2" step="0.05" v-model.number="localScale" /></label>
    </div>

    <div class="grid" :style="gridStyle">
      <div v-for="e in emojis" :key="e.id" class="cell">
        <img :src="e.preview_url || e.url" :alt="e.name" :style="imgStyle" />
        <div class="name">{{ e.name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, toRefs } from 'vue'
import type { Emoji } from '../types/emoji'

const props = defineProps<{
  emojis: Emoji[]
  perRow?: number
  scale?: number
  showControls?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:scale', value: number): void
}>()

// 使用非解构方式读取 props，避免 toRefs 在默认值上的类型问题
const perRow = computed(() => props.perRow ?? 8)
const showControls = computed(() => props.showControls ?? false)
const emojisRef = computed(() => props.emojis ?? [])
const initialScale = computed(() => props.scale ?? 1)

const localScale = ref<number>(initialScale.value)

watch(localScale, (v) => emit('update:scale', v))

const gridStyle = computed(() => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${perRow.value}, 1fr)`,
  gap: '6px',
}))

const imgStyle = computed(() => ({
  width: `${Math.round(40 * localScale.value)}px`,
  height: `${Math.round(40 * localScale.value)}px`,
  objectFit: 'contain' as const,
}))
</script>

<style scoped>
.grid { padding: 6px }
.cell { display:flex; flex-direction:column; align-items:center; font-size: 11px }
.name { margin-top:4px }
.controls { padding: 8px }
</style>
