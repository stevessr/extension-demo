<template>
  <div class="options">
    <h2>Extension Options</h2>

    <div class="tabs">
      <button :class="{active: tab==='settings'}" @click="tab='settings'">设置</button>
      <button :class="{active: tab==='manage'}" @click="tab='manage'">表情管理</button>
      <button :class="{active: tab==='io'}" @click="tab='io'">导入 / 导出</button>
    </div>

    <Suspense>
      <template #default>
        <component :is="currentTabComponent" :settings="settings" v-if="currentTabComponent" />
      </template>
      <template #fallback>
        <div>加载中…</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { getEmojiGroups, saveEmojiGroups, exportAll, importAll, getEmojiSettings, saveEmojiSettings } from '../utils/emojiStorage'
import type { Emoji } from '../types/emoji'

// lazy-loaded components
const SettingsTab = () => import('./tabs/SettingsTab.vue')
const ManageTab = () => import('./tabs/ManageTab.vue')
const ImportExportTab = () => import('./tabs/ImportExportTab.vue')

const currentTabComponent = computed(() => {
  switch (tab.value) {
    case 'settings': return SettingsTab
    case 'manage': return ManageTab
    case 'io': return ImportExportTab
    default: return null
  }
})

const tab = ref<'settings'|'manage'|'io'>('settings')

const greeting = ref('Hello')
const saved = ref('')

const groups = ref<Array<any>>([])
const flatEmojis = computed(() => groups.value.flatMap(g => g.emojis || [] as Emoji[]))

const settings = ref<any>(null)

const importText = ref('')

function save() {
  chrome.storage.sync.set({ greeting: greeting.value }, () => {
    saved.value = greeting.value
  })
}

async function loadAll() {
  groups.value = await getEmojiGroups()
  settings.value = await getEmojiSettings()
}

onMounted(() => {
  chrome.storage.sync.get(['greeting'], (res: any) => {
    if (res?.greeting) greeting.value = res.greeting
  })
  loadAll()
})

async function addDummy() {
  const id = crypto.randomUUID?.() ?? String(Date.now())
  const e: Emoji = { id, name: '示例', url: 'https://via.placeholder.com/64', preview_url: 'https://via.placeholder.com/64' }
  if (!groups.value[0]) groups.value.push({ id: 'g1', name: '默认', emojis: [] })
  groups.value[0].emojis.push(e)
  await saveEmojiGroups(groups.value)
  loadAll()
}

async function onScaleChange(v: number) {
  if (!settings.value) settings.value = {}
  settings.value.scale = v
  await saveEmojiSettings(settings.value)
}

async function doExport() {
  const text = await exportAll()
  // 触发下载
  const blob = new Blob([text], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'emoji-export.json'
  a.click()
  URL.revokeObjectURL(url)
}

async function doImport() {
  try {
    await importAll(importText.value)
    await loadAll()
    alert('导入完成')
  } catch (err) {
    alert('导入失败: ' + String(err))
  }
}
</script>

<style scoped>
.options { padding: 12px }
input { margin-left: 6px }
.tabs { display:flex; gap:8px; margin-bottom:12px }
.tabs button { padding:6px 10px }
.tabs button.active { background:#007bff; color:white }
</style>
