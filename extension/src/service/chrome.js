export default {
    open: async options => await chrome.tabs.create(options),
    close: tabId => chrome.tabs.remove(tabId),
    send: message => chrome.runtime.sendMessage(message, () => chrome.runtime.lastError),
    save: item => chrome.storage.local.set(item),
    get: async item => await chrome.storage.local.get(item),
    remove: key => chrome.storage.local.remove(key),
    reload: tabId => chrome.tabs.reload(tabId),
    tabs: async options => await chrome.tabs.query(options),
    sendTab: (tabId, message) => chrome.tabs.sendMessage(tabId, message, () => chrome.runtime.lastError)
}
