export const openPage = async options => await chrome.tabs.create(options)

export const closeTab = tabId => chrome.tabs.remove(tabId)

export const sendMessage = message => chrome.runtime.sendMessage(message , () => chrome.runtime.lastError)

export const saveStorage = async items => await chrome.storage.local.set(items)

export const getStorage = async items => await chrome.storage.local.get(items)