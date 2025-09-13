<template>
  <div class="manage-tab">
    <h3>表情管理</h3>
    <div class="groups">
      <div v-for="g in groups" :key="g.id" class="group">
        <div class="group-header">
          <input v-model="g.name" />
          <button @click="removeGroup(g.id)">删除分组</button>
        </div>
        <EmojiGrid :emojis="g.emojis" :perRow="settings?.perRow || 8" :scale="settings?.scale || 1" />
        <div>
          <button @click="addEmoji(g.id)">向分组添加示例表情</button>
        </div>
      </div>
    </div>
    <div style="margin-top:12px">
      <button @click="createGroup">新建分组</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import EmojiGrid from '../../components/EmojiGrid.vue'
import { getEmojiGroups, saveEmojiGroups, getEmojiSettings } from '../../utils/emojiStorage'
import type { EmojiGroup, Emoji } from '../../types/emoji'

const groups = ref<EmojiGroup[]>([])
const settings = ref<any>(null)

async function load() {
  groups.value = await getEmojiGroups()
  settings.value = await getEmojiSettings()
}

onMounted(() => load())

async function createGroup() {
  const id = crypto.randomUUID?.() ?? String(Date.now())
  groups.value.push({ id, name: '新分组', icon: undefined, emojis: [] })
  await saveEmojiGroups(groups.value)
}

async function removeGroup(id: string) {
  const idx = groups.value.findIndex(g => g.id === id)
  if (idx >= 0) {
    groups.value.splice(idx, 1)
    await saveEmojiGroups(groups.value)
  }
}

async function addEmoji(groupId: string) {
  const g = groups.value.find(x => x.id === groupId)
  if (!g) return
  const id = crypto.randomUUID?.() ?? String(Date.now())
  const e: Emoji = { id, name: '示例', url: 'https://via.placeholder.com/64', preview_url: 'https://via.placeholder.com/64' }
  g.emojis.push(e)
  await saveEmojiGroups(groups.value)
}

// watch for group name edits and autosave (simple approach)
setInterval(() => saveEmojiGroups(groups.value), 3000)

</script>

<style scoped>
.group { border:1px solid #eee; margin-bottom:10px; padding:8px }
.group-header { display:flex; gap:8px; align-items:center }
</style>
