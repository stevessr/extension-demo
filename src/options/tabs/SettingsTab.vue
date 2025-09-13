<template>
  <div class="settings-tab">
    <h3>设置</h3>
    <label>每行表情数量: <input type="number" v-model.number="local.perRow" min="1" /></label>
    <label>缩放比例: <input type="range" min="0.3" max="2" step="0.05" v-model.number="local.scale" /></label>
    <div style="margin-top:8px">
      <button @click="save">保存设置</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { saveEmojiSettings } from '../../utils/emojiStorage'
import type { EmojiSettings } from '../../types/emoji'
import { EmojiOutputFormat } from '../../types/emoji'

const props = defineProps<{ settings: EmojiSettings | null }>()

const local = reactive<EmojiSettings>({
  scale: props.settings?.scale ?? 1,
  perRow: props.settings?.perRow ?? 8,
  outputFormat: props.settings?.outputFormat ?? EmojiOutputFormat.Markdown,
  customFormat: props.settings?.customFormat,
})

async function save() {
  await saveEmojiSettings(local)
  alert('设置已保存')
}
</script>

<style scoped>
label { display:block; margin:8px 0 }
</style>
