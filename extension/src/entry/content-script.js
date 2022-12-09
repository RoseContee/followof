import browser from '../service/chrome'
import { formattedDateTime } from '../lib/utils'

browser.save({web_token: window.localStorage.getItem('token')})

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    if (message.signal === 'ChangeSettings') {
        changeSettings(message.settings)
    } else if (message.signal === 'UpdateNumbers') {
        updateNumbers(message.payload)
    }
})

const changeSettings = settings => {
    let follow_tool = document.getElementById('follow-tool'),
        follow_tool_label = document.getElementById('follow-tool-label')
    if (follow_tool) {
        follow_tool.checked = !!settings.follow_tool
        if (follow_tool_label) {
            if (follow_tool.checked) {
                follow_tool_label.innerText = 'Active'
                follow_tool_label.classList.remove('text-danger')
            } else {
                follow_tool_label.innerText = 'Inactive'
                follow_tool_label.classList.add('text-danger')
            }
        }
    }
    const scan_tool = document.getElementById('scan-tool'),
        scan_tool_label = document.getElementById('scan-tool-label')
    if (scan_tool) {
        scan_tool.checked = !!settings.scan_tool
        if (scan_tool_label) {
            if (scan_tool.checked) {
                scan_tool_label.innerText = 'On'
                scan_tool_label.classList.remove('text-danger')
            } else {
                scan_tool_label.innerText = 'Off'
                scan_tool_label.classList.add('text-danger')
            }
        }
    }
    const scan_interval = document.getElementById('scan-interval')
    scan_interval && (scan_interval.value = settings.scan_interval)
}

const updateNumbers = payload => {
    if (payload.number) {
        const active = document.getElementById('active-followers')
        if (active) active.innerText = payload.number.active
        const expired = document.getElementById('expired-followers')
        if (expired) expired.innerText = payload.number.expired
        const following = document.getElementById('following-followers')
        if (following) following.innerText = payload.number.following
    }
    if (payload.scanned_at) {
        const scanned_at = document.getElementById('scanned-at')
        if (scanned_at) scanned_at.innerText = formattedDateTime(payload.scanned_at)
    }
    if (payload.total_followed) {
        const total_followed = document.getElementById('total-followed')
        if (total_followed) total_followed.innerText = payload.total_followed
    }
    if (payload.today_followed) {
        const today_followed = document.getElementById('today-followed')
        if (today_followed) today_followed.innerText = payload.today_followed
    }
}
