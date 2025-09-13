<template>
  <div class="popup">
    <h3>Extension Popup</h3>

    <div style="margin-bottom:8px">
      <button @click="pingContent">Ping content script</button>
    </div>

    <div style="margin-bottom:8px">
      <button @click="loadButton" v-if="!antdLoaded">Load Antd Button</button>
      <component v-else :is="antdButton" @click="onAntdClick">Antd Button</component>
    </div>

    <div style="margin-top:8px">
      <EmojiGrid :emojis="emojis" :perRow="settings?.perRow || 6" :scale="settings?.scale || 1" showControls @update:scale="onScaleUpdate" />
    </div>

    <pre>{{ reply }}</pre>
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, onMounted } from 'vue'
import { loadAntdComponent } from '../utils/lazyAntd'
import EmojiGrid from '../components/EmojiGrid.vue'
import { getEmojiGroups, getEmojiSettings, saveEmojiSettings } from '../utils/emojiStorage'
import type { Emoji } from '../types/emoji'

const reply = ref('')
const antdLoaded = ref(false)
const antdButton = shallowRef<any>(null)

const emojis = ref<Emoji[]>([])
const settings = ref<any>(null)

function pingContent() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
    const tabId = tabs?.[0]?.id
    if (tabId) {
      chrome.tabs.sendMessage(tabId, { type: 'PING_FROM_POPUP' }, (res: any) => {
        reply.value = JSON.stringify(res)
      })
    } else {
      reply.value = 'no active tab'
    }
  })
}

async function loadData() {
  const groups = await getEmojiGroups()
  emojis.value = groups.flatMap((g: any) => g.emojis || [])
  settings.value = await getEmojiSettings()
}

onMounted(() => loadData())

async function onScaleUpdate(v: number) {
  if (!settings.value) settings.value = {}
  settings.value.scale = v
  await saveEmojiSettings(settings.value)
}

async function loadButton() {
  try {
    const { component: Button } = await loadAntdComponent('Button')
    antdButton.value = Button
    antdLoaded.value = true
  } catch (err) {
    reply.value = 'load error: ' + String(err)
  }
}

function onAntdClick() {
  reply.value = 'Antd Button clicked'
}
</script>

<style scoped>
.popup { padding: 12px; width: 280px }
button { margin-top: 8px }
</style>
