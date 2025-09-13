// Simple content script that listens for messages and alters the page slightly
console.log('[ext] content script injected')

chrome.runtime.onMessage.addListener((msg: any, sender: any, sendResponse: any) => {
  if (msg?.type === 'PING_FROM_POPUP') {
    console.log('[ext] content got PING_FROM_POPUP', msg)
    sendResponse({ type: 'PONG', from: 'content' })
  }
})

// Example: add a small badge to the page to show the extension is active
const extBadge = document.createElement('div')
extBadge.textContent = 'Ext'
Object.assign(extBadge.style, {
  position: 'fixed',
  right: '8px',
  bottom: '8px',
  background: '#ff3b30',
  color: 'white',
  padding: '4px 8px',
  borderRadius: '6px',
  zIndex: '999999'
})
document.documentElement.appendChild(extBadge)
