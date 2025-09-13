import type { EmojiGroup, Emoji } from './emoji'

// 单个索引项，用于快速查找与搜索
export interface EmojiIndexEntry {
  id: string
  groupId?: string
  name: string
  tokens: string[] // 分词，用于搜索
  preview_url?: string
  url: string
}

// 索引结构：按 id 映射
export type EmojiIndex = Record<string, EmojiIndexEntry>

// 简单的分词/归一化函数
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
}

// 从分组构建索引
export function buildEmojiIndex(groups: EmojiGroup[]): EmojiIndex {
  const idx: EmojiIndex = {}
  for (const g of groups) {
    for (const e of g.emojis || []) {
      const tokens = [e.name || ''].flatMap(t => tokenize(t))
      idx[e.id] = {
        id: e.id,
        groupId: g.id,
        name: e.name,
        tokens,
        preview_url: e.preview_url,
        url: e.url,
      }
    }
  }
  return idx
}

// 辅助：基于索引的简单搜索
export function searchIndex(idx: EmojiIndex, query: string, limit = 50) {
  const qtokens = tokenize(query)
  if (!qtokens.length) return [] as EmojiIndexEntry[]
  const results: EmojiIndexEntry[] = []
  for (const k in idx) {
    const entry = idx[k]
    const score = qtokens.reduce((s, t) => s + (entry.tokens.includes(t) ? 1 : 0), 0)
    if (score > 0) results.push(entry)
    if (results.length >= limit) break
  }
  // 简单按匹配数倒序
  results.sort((a, b) => {
    const sa = qtokens.reduce((s, t) => s + (a.tokens.includes(t) ? 1 : 0), 0)
    const sb = qtokens.reduce((s, t) => s + (b.tokens.includes(t) ? 1 : 0), 0)
    return sb - sa
  })
  return results
}
