<template>
  <div class="io-tab">
    <h3>导入 / 导出</h3>
    <div>
      <button @click="doExport">导出为 JSON 文件</button>
    </div>
    <div style="margin-top:8px">
      <textarea v-model="text" rows="8" style="width:100%"></textarea>
      <div>
        <button @click="doImport">从文本导入</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { exportAll, importAll } from '../../utils/emojiStorage'

const text = ref('')

async function doExport() {
  const json = await exportAll()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'emoji-export.json'
  a.click()
  URL.revokeObjectURL(url)
}

async function doImport() {
  try {
    await importAll(text.value)
    alert('导入完成')
  } catch (err) {
    alert('导入失败: ' + String(err))
  }
}
</script>

<style scoped>
textarea { font-family: monospace }
</style>
