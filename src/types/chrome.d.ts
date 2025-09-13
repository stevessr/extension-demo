// Minimal ambient declaration for `chrome` to avoid TypeScript errors in-editor.
// This is intentionally small. For full typing install `@types/chrome`.
declare namespace chrome {
  const runtime: any
  const tabs: any
  const storage: any
}

declare const chrome: typeof chrome
