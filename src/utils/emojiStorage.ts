import type { Emoji, EmojiGroup, EmojiSettings } from '../types/emoji'

const EMOJI_GROUPS_KEY = 'emoji:groups'
const EMOJI_SETTINGS_KEY = 'emoji:settings'

function getStorage(key: string): Promise<any> {
  return new Promise((res) => {
    chrome.storage.sync.get([key], (out: any) => res(out?.[key]))
  })
}

function setStorage(key: string, value: any): Promise<void> {
  return new Promise((res) => {
    chrome.storage.sync.set({ [key]: value }, () => res())
  })
}

export async function getEmojiGroups(): Promise<EmojiGroup[]> {
  const stored = (await getStorage(EMOJI_GROUPS_KEY)) as EmojiGroup[] | undefined
  return stored || []
}

export async function saveEmojiGroups(groups: EmojiGroup[]): Promise<void> {
  await setStorage(EMOJI_GROUPS_KEY, groups)
}

export async function getEmojiSettings(): Promise<EmojiSettings | undefined> {
  const s = (await getStorage(EMOJI_SETTINGS_KEY)) as EmojiSettings | undefined
  return s
}

export async function saveEmojiSettings(s: EmojiSettings): Promise<void> {
  await setStorage(EMOJI_SETTINGS_KEY, s)
}

export async function exportAll(): Promise<string> {
  const groups = await getEmojiGroups()
  const settings = await getEmojiSettings()
  return JSON.stringify({ groups, settings }, null, 2)
}

export async function importAll(jsonText: string): Promise<void> {
  const parsed = JSON.parse(jsonText)
  if (parsed?.groups) await saveEmojiGroups(parsed.groups)
  if (parsed?.settings) await saveEmojiSettings(parsed.settings)
}
