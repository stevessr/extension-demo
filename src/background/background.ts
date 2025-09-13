console.log('[ext] background service worker started')

chrome.runtime.onInstalled.addListener(() => {
  console.log('[ext] installed')
})

chrome.runtime.onMessage.addListener((msg: any, sender: any, sendResponse: any) => {
  console.log('[ext] background received', msg)
  if (msg?.type === 'FROM_CONTENT') {
    // echo back
    sendResponse({ received: true })
  }
})
