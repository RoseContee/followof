import {
    currencyFormat,
    addElementClass, changeElementInnerHTML, changeElementsInnerHTML, waitElementFor
} from '../lib/utils'
import followofRequest from '../service/followof'
import onlyfansRequest from '../service/onlyfans'

let me, onlyfans
const checkProfile = async () => {
    me = await followofRequest.profile()
    return me.email && me.onlyfans && me.onlyfans.id === (onlyfans = await onlyfansRequest.profile()).id
}

const runChatScript = async () => {
    let elem = document.querySelector('.b-chat__header__title .g-page-title .follow-status')
    elem && elem.remove()
    elem = document.querySelector('.b-chat__header__sub-title')
    elem && elem.remove()
    elem = await waitElementFor('.b-chat__header__title')
    elem.insertAdjacentHTML('afterend', chatSubHeader)
    elem = document.querySelector('.b-chat__header__sub-title')
    if (!(await checkProfile())) {
        return changeElementsInnerHTML([
            '.b-chat__header__sub-title .fan-status',
            '.b-chat__header__sub-title .fan-resub',
            '.b-chat__header__sub-title .fan-spend'
        ], '?')
    }
    const fan_id = location.pathname.replace('/my/chats/chat/', '').split('/')[0]
    onlyfansRequest.userProfile(fan_id).then(fan => {
        if (me.time_waster_helper) {
            changeElementsInnerHTML([
                '.b-chat__header__sub-title .fan-status',
                '.b-chat__header__sub-title .fan-resub',
                '.b-chat__header__sub-title .fan-spend'
            ], '?')
        } else elem.remove()
        if (fan.error) return
        if (me.time_waster_helper) {
            if (me.subscription) {
                const active = fan.subscribedOnExpiredNow
                changeElementInnerHTML('.b-chat__header__sub-title .fan-status', active === false ? 'Active' : active ? 'Expired' : '-')
                addElementClass('.b-chat__header__sub-title .fan-status', active === false ? 'text-success' : active ? 'text-danger' : 'text-dark')
                const rebill = fan.subscribedOnData && !!fan.subscribedOnData.renewedAt ? 'On' : (fan.subscribedOnDuration ? (onlyfans.subscribePrice ? 'Off' : 'On') : '-')
                changeElementInnerHTML('.b-chat__header__sub-title .fan-resub', rebill)
                addElementClass('.b-chat__header__sub-title .fan-resub', rebill == 'On' ? 'text-success' : rebill === 'Off' ? 'text-danger' : 'text-dark')
                const totalSumm = fan.subscribedOnData && fan.subscribedOnData.totalSumm || 0,
                    subscribesSumm = fan.subscribedOnData && fan.subscribedOnData.subscribesSumm || 0,
                    postsSumm = fan.subscribedOnData && fan.subscribedOnData.postsSumm || 0,
                    messagesSumm = fan.subscribedOnData && fan.subscribedOnData.messagesSumm || 0,
                    streamsSumm = fan.subscribedOnData && fan.subscribedOnData.streamsSumm || 0,
                    tipsSumm = fan.subscribedOnData && fan.subscribedOnData.tipsSumm || 0
                changeElementInnerHTML('.b-chat__header__sub-title .fan-spend', `
                    <span class="${totalSumm ? 'text-success' : 'text-danger'}">${currencyFormat(totalSumm)}</span>
                    <span class="spend-tooltip">
                        <svg class="g-icon" aria-hidden="true">
                            <use xlink:href="/theme/onlyfans/spa/icons/sprite.svg#icon-info"
                                href="/theme/onlyfans/spa/icons/sprite.svg#icon-info"></use>
                        </svg>
                        <div class="tooltip" role="tooltip" aria-hidden="false" x-placement="top">
                            <div class="tooltip-inner">
                                <ul>
                                    <li>
                                        <div class="mr-2">Subscriptions</div>
                                        <div>${currencyFormat(subscribesSumm)}</div>
                                    </li>
                                    <li>
                                        <div class="mr-2">Posts</div>
                                        <div>${currencyFormat(postsSumm)}</div>
                                    </li>
                                    <li>
                                        <div class="mr-2">Messages</div>
                                        <div>${currencyFormat(messagesSumm)}</div>
                                    </li>
                                    <li>
                                        <div class="mr-2">Streams</div>
                                        <div>${currencyFormat(streamsSumm)}</div>
                                    </li>
                                    <li>
                                        <div class="mr-2">Tips</div>
                                        <div>${currencyFormat(tipsSumm)}</div>
                                    </li>
                                    <li>
                                        <div class="mr-2">Total</div>
                                        <div>${currencyFormat(totalSumm)}</div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </span>
                `)
            } else {
                elem.insertAdjacentHTML('beforeend', `
                    <a href="${followofRequest.baseURL}/upgrade" class="g-btn m-flat ml-0" target="_blank">👉 Show this info</a>
                `)
            }
        }
        let canFollow = true, status = null
        fan.listsStates.map(el => {
            if (el.type === 'following') {
                el.hasUser && (status = 'followed')
                canFollow = !el.hasUser
            }
        })
        !status && (status = canFollow && fan.canAddSubscriber && !fan.subscribePrice ? 'pending' : 'premium')
        followofRequest.checkSub(onlyfans.id, fan_id).then(data => {
            if (data.allowed !== undefined) {
                if (!data.allowed && status === 'pending') status = 'skipped'
                document.querySelector('.b-chat__header__title .g-page-title').insertAdjacentHTML('beforeend', `
                    <div class="follow-status b-username-row g-sm-text m-more-fs ml-1 ${!['followed', 'pending'].includes(status) && 'text-danger'}">
                        ${
                            status === 'followed'
                                ? 'Following'
                                : (status === 'pending'
                                    ? 'Pending Follow'
                                    : `Not following, ${status === 'skipped' ? 'Skipped' : 'Premium'}`
                                )
                        }
                        ${
                            status === 'followed'
                                ? `<button type="button" class="g-btn m-flat ml-1">Click to unfollow, and skip future follow</button>`
                                : (status === 'pending'
                                    ? `<button type="button" class="g-btn m-flat ml-1">Click to skip follow this user</button>`
                                    : (status === 'skipped'
                                        ? `<button type="button" class="g-btn m-flat ml-1">Click to add user to follow list</button>`
                                        : ''
                                    )
                                )
                        }
                    </div>
                `)
                elem = document.querySelector('.b-chat__header__title .g-page-title .follow-status button')
                elem && elem.addEventListener('click', () => {
                    if (status === 'followed') {
                        onlyfansRequest.reasons().then(data => {
                            if (Array.isArray(data)) {
                                document.body.insertAdjacentHTML('beforeend', unsubscribeModal)
                                let select = `<option value="0">No specific reason</option>`
                                data.forEach(item => select += `<option value="${item.id}">${item.name}</option>`)
                                document.querySelector('#followofUnsubscribeModal .unsubscribe-reason').innerHTML = select
                                document.querySelector('#followofUnsubscribeModal .btn-cancel').addEventListener('click', () => closeUnsubscribeModal())
                                document.querySelector('#followofUnsubscribeModal .btn-unsubscribe').addEventListener('click', () => {
                                    const reason = document.querySelector('#followofUnsubscribeModal .unsubscribe-reason').value
                                    onlyfansRequest.unfollowFan(fan_id, reason).then(() => {
                                        closeUnsubscribeModal()
                                        status = 'pending'
                                        followofRequest.updateFollowStatus(onlyfans.id, fan_id, status).then(() => runChatScript())
                                    })
                                })
                            }
                        })
                    } else if (['pending', 'skipped'].includes(status)) {
                        followofRequest.updateFollowStatus(onlyfans.id, fan_id, status).then(() => runChatScript())
                    }
                })
            }
        })
    })
}

const chatSubHeader = `
    <div class="b-chat__header__sub-title">
        <div class="d-flex">
            <span>Status:</span>
            <span class="fan-status mr-1">
                <svg extra-class="" class="g-icon" aria-hidden="true" data-original-title="null">
                    <use xlink:href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"
                        href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"></use>
                </svg>
            </span>
            <span>Resub:</span>
            <span class="fan-resub mr-1">
                <svg extra-class="" class="g-icon" aria-hidden="true" data-original-title="null">
                    <use xlink:href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"
                        href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"></use>
                </svg>
            </span>
            <span>Spend:</span>
            <span class="fan-spend mr-1">
                <svg extra-class="" class="g-icon" aria-hidden="true" data-original-title="null">
                    <use xlink:href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"
                        href="/theme/onlyfans/spa/icons/sprite.svg#icon-loading"></use>
                </svg>
            </span>
        </div>
    </div>
`

const unsubscribeModal = `
    <div id="followofUnsubscribeModal" style="position: absolute; z-index: 1040;">
        <div class="modal fade show" style="display: block;">
            <div class="modal-dialog modal-sm modal-dialog-centered">
                <span tabindex="0"></span>
                <div class="modal-content">
                    <header class="modal-header"><h4 class="modal-title">Subscription</h4></header>
                    <div class="modal-body m-reset-body-padding-top m-reset-body-padding-bottom">
                        <div class="dialog_message">
                            Are you sure you want to cancel your subscription?
                        </div>
                        <div class="dialog_form">
                            <div class="v-input multiselect__tags m-with-icon-prepend v-input--hide-details v-input--is-label-active v-input--is-dirty theme--light v-text-field v-text-field--is-booted v-text-field--enclosed v-text-field--outlined v-select">
                                <div class="v-input__control">
                                    <div class="v-input__slot">
                                        <fieldset aria-hidden="true"><legend style="width: 132px;"><span class="notranslate">&ZeroWidthSpace;</span></legend></fieldset>
                                        <div class="v-select__slot">
                                            <label for="input-213" class="v-label v-label--active theme--light" style="left: 0px; right: auto; position: absolute;">
                                                Reason for cancellation
                                            </label>
                                            <select class="v-select__selections unsubscribe-reason" style="appearance: auto;">
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <footer class="modal-footer">
                        <button type="button" class="g-btn m-flat m-btn-gaps m-reset-width btn-cancel">Cancel</button>
                        <button type="button" class="g-btn m-flat m-btn-gaps m-reset-width btn-unsubscribe">Unsubscribe</button>
                    </footer>
                </div>
            </div>
        </div>
        <div class="modal-backdrop"></div>
    </div>
`

const closeUnsubscribeModal = () => {
    const elem = document.querySelector('#followofUnsubscribeModal')
    if (elem) elem.remove()
}

if (location.href.includes('https://onlyfans.com/my/chats/chat/')) {
    runChatScript()
}

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    if (message.signal === 'InjectChat') {
        runChatScript()
    }
})
