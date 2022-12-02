export default {
    open: async options => await chrome.tabs.create(options),
    close: tabId => chrome.tabs.remove(tabId),
    send: message => chrome.runtime.sendMessage(message, () => chrome.runtime.lastError),
    save: item => chrome.storage.local.set(item),
    get: async item => await chrome.storage.local.get(item),
    remove: item => chrome.storage.local.remove(item)
}
