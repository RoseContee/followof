import browser from '../service/chrome'
import { formattedDateTime } from '../lib/utils'
import followofRequest from '../service/followof'
import onlyfansRequest from '../service/onlyfans'

browser.save({web_token: window.localStorage.getItem('token')})

if (location.pathname.includes('/dashboard')) {
    document.addEventListener('click', async e => {
        if (e.target.classList.contains('unfollow-skip')) {
            const onlyfans = e.target.dataset.onlyfans, fan_id = e.target.dataset.fan
            const me = await followofRequest.profile()
            if (!me.email) alert('Please log into the extension first.')
            else if (!me.onlyfans) alert('Your extension is not connected with onlyfans.com.')
            else if (me.onlyfans.id != onlyfans) alert('Your extension is using different onlyfans account with followof.com.')
            document.getElementById('loading-data').style.display = 'block';
            browser.send({
                signal: 'UnfollowRequest',
                onlyfans: onlyfans,
                fan_id: fan_id,
            })
        }
    })
}

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    if (message.signal === 'ChangeSettings') {
        changeSettings(message.settings)
    } else if (message.signal === 'UpdateNumbers') {
        updateNumbers(message.payload)
    } else if (message.signal === 'UnfollowReasons') {
        if (!message.onlyfans) alert('Your extension is using different account with onlyfans.com.')
        else {
            document.getElementById('loading-data').style.display = 'none';
            document.body.insertAdjacentHTML('beforeend', unfollowModal)
            let select = `<option value="0">No specific reason</option>`
            message.reasons.forEach(item => select += `<option value="${item.id}">${item.name}</option>`)
            document.querySelector('#unfollowModal .unsubscribe-reason').innerHTML = select
            document.querySelector('#unfollowModal .btn-close').addEventListener('click', () => closeUnfollowModal())
            document.querySelector('#unfollowModal .btn-cancel').addEventListener('click', () => closeUnfollowModal())
            document.querySelector('#unfollowModal .btn-unsubscribe').addEventListener('click', () => {
                const reason = document.querySelector('#unfollowModal .unsubscribe-reason').value
                document.getElementById('loading-data').style.display = 'block';
                closeUnfollowModal()
                browser.send({
                    signal: 'UnfollowFan',
                    onlyfans: message.onlyfans,
                    fan_id: message.fan_id,
                    reason: reason
                })
            })
        }
    } else if (message.signal === 'UnfollowedFan') {
        document.getElementById('loading-data').style.display = 'none';
        if (message.status) {
            const elem = document.getElementById('updateSubButton')
            if (elem) {
                elem.dataset.sub = message.fan_id
                elem.dataset.status = message.status
                elem.click()
            }
        }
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
    /*if (payload.total_followed) {
        const total_followed = document.getElementById('total-followed')
        if (total_followed) total_followed.innerText = payload.total_followed
    }*/
    if (payload.today_followed) {
        const today_followed = document.getElementById('today-followed')
        if (today_followed) today_followed.innerText = payload.today_followed
    }
}

const closeUnfollowModal = () => {
    let elem = document.querySelector('#unfollowModal')
    if (elem) elem.remove()
}

const unfollowModal = `
    <div id="unfollowModal" class="modal fade show" aria-modal="true" role="dialog" style="display: block;">
        <div class="modal-backdrop fade show" style="z-index:0"></div>
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title fw-normal">Subscription</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <p>Are you sure you want to cancel your subscription?</p>
                    <label>Reason for cancellation:</label>
                    <select class="form-control unsubscribe-reason"></select>
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-default btn-unsubscribe">Unsubscribe</button>
                    <button type="button" class="btn btn-light btn-cancel">Cancel</button>
                </div>
            </div>
        </div>
    </div>
`
