// Interfaces for emoji storage and UI settings
export type UUID = string;

export interface Emoji {
  id: UUID; // 唯一标识符
  name: string; // 表情名称（可为空或描述）
  url: string; // 原始资源链接（可能用于下载或引用）
  preview_url?: string; // 预览图（可选，若与 url 不同）
  origin_url?: string; // 来源页面或原始托管地址（可选）
}

// 表情分组
export interface EmojiGroup {
  id: UUID;
  name: string; // 分组显示名
  icon?: string; // 分组图标：可以是文本（例如表情符号）或 URL（以 http/https 开头）
  emojis: Emoji[]; // 分组内的表情数组
}

// 特殊分组常量/类型定义
export enum SpecialEmojiGroupKey {
  Ungrouped = "__UNGROUPED__",
  Hot = "__HOT__",
}

export interface SpecialEmojiGroup {
  key: SpecialEmojiGroupKey; // 使用上面的枚举值
  name: string; // 显示名称（例如 "未分组"、"热门"）
  icon?: string; // 图标，text 或 url
  emojis: Emoji[];
}

// 输出格式枚举与自定义格式
export enum EmojiOutputFormat {
  Markdown = "markdown",
  HTML = "html",
  Custom = "custom",
}

// 表情面板设置
export interface EmojiSettings {
  scale: number; // 缩放比例，例如 1 = 100%, 0.75 = 75%
  perRow: number; // 每行显示的表情数
  outputFormat: EmojiOutputFormat; // 预设格式
  customFormat?: string; // 当 outputFormat === Custom 时使用，支持占位符例如 {url} {name} {markdown}
}

// 简单工厂/默认值
export const defaultEmojiSettings: EmojiSettings = {
  scale: 1,
  perRow: 8,
  outputFormat: EmojiOutputFormat.Markdown,
  customFormat: "{markdown}",
};

// 小工具：将 Emoji 转为指定的输出格式
export function formatEmojiOutput(e: Emoji, format: EmojiOutputFormat, customFormat?: string): string {
  const markdown = `![${e.name || 'emoji'}](${e.preview_url || e.url})`;
  const html = `<img alt="${escapeHtml(e.name || '')}" src="${escapeHtml(e.preview_url || e.url)}" />`;

  if (format === EmojiOutputFormat.Markdown) return markdown;
  if (format === EmojiOutputFormat.HTML) return html;
  if (format === EmojiOutputFormat.Custom) {
    const tpl = customFormat || "{markdown}";
    return tpl.replace(/{url}/g, e.url)
      .replace(/{preview_url}/g, e.preview_url || e.url)
      .replace(/{origin_url}/g, e.origin_url || '')
      .replace(/{name}/g, e.name)
      .replace(/{markdown}/g, markdown)
      .replace(/{html}/g, html);
  }
  return markdown;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>\"']/g, (c) => {
    switch (c) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return c;
    }
  });
}
