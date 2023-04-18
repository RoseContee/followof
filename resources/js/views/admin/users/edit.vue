<template>
    <h3 class="mb-4">User > {{ (user || {}).name || (user || {}).email }}</h3>
    <div class="my-4">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <a href="javascript:void(0)" class="nav-link" :class="{'active': type === 'account'}"
                   @click="changeTab('account')">
                    Account
                </a>
            </li>
            <li class="nav-item">
                <a href="javascript:void(0)" class="nav-link" :class="{'active': type === 'earning'}"
                   @click="changeTab('earning')">
                    Earning
                </a>
            </li>
        </ul>
        <div class="row mt-3">
            <div class="col-12" v-if="type === 'account'">
                <div>
                    <h5 class="mb-3">Account</h5>
                    <div class="alert alert-success alert-dismissible message" v-if="updatedSetting">
                        The account setting has been updated.
                        <button type="button" class="btn-close" @click="updatedSetting = false"></button>
                    </div>
                    <div class="mb-3">
                        <label>Status</label>
                        <select id="status" class="form-control" v-model="status">
                            <option value="1">Active</option>
                            <option value="0">Inactive</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label>Upgraded</label>
                        <select id="status" class="form-control" v-model="upgraded"
                                :class="{'is-invalid': error_bag.upgraded}"
                                @change="error_bag.upgraded = ''">
                            <option value="1">Yes</option>
                            <option value="0" v-if="!(((user || {}).subscription || {}).expires_on)">
                                No
                            </option>
                        </select>
                        <label class="invalid-feedback mt-0">{{ error_bag.upgraded }}</label>
                    </div>
                    <button class="btn btn-default" :disabled="!validatedSetting" @click="updateSetting">
                        Save
                    </button>
                </div>

                <hr>

                <div>
                    <h5 class="mb-3">Account Information</h5>
                    <div class="alert alert-success alert-dismissible message" v-if="updatedAccount">
                        The account information has been updated.
                        <button type="button" class="btn-close" @click="updatedAccount = false"></button>
                    </div>
                    <div class="mb-3">
                        <input type="email" id="email" class="form-control"
                               :class="{'is-invalid': error_bag.email}"
                               v-model="email" @input="error_bag.email = ''"
                               placeholder="Email">
                        <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
                    </div>
                    <button class="btn btn-default"
                            :disabled="!validatedAccount" @click="updateAccount">
                        Save details
                    </button>
                </div>

                <hr>

                <div>
                    <h5 class="mb-3">Change Password</h5>
                    <div class="alert alert-success alert-dismissible message" v-if="updatedPassword">
                        The password has been updated.
                        <button type="button" class="btn-close" @click="updatedPassword = false"></button>
                    </div>
                    <div class="mb-3">
                        <input type="password" id="new-password" class="form-control"
                               :class="{'is-invalid': error_bag.password}"
                               v-model="password" @input="checkPassword"
                               placeholder="New password">
                        <label for="new-password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
                    </div>
                    <div class="mb-3">
                        <input type="password" id="confirm-password" class="form-control"
                               :class="{'is-invalid': error_bag.password_confirmation}"
                               v-model="password_confirmation" @input="checkPassword"
                               placeholder="Confirm password">
                        <label for="confirm-password" class="invalid-feedback mt-0">{{ error_bag.password_confirmation }}</label>
                    </div>
                    <button class="btn btn-default"
                            :disabled="!validatedPassword" @click="updatePassword">
                        Update password
                    </button>
                </div>
            </div>
            <div class="col-12" v-else>
                <div class="row">
                    <div class="col-lg-4">
                        <div class="card mb-3">
                            <div class="card-header bg-info p-3">
                                <div class="row">
                                    <h6 class="col-7 mb-0">CURRENT BALANCE</h6>
                                    <h6 class="col-5 mb-0">{{ currencyFormat(user && user.earning && user.earning.lifetime_balance || 0) }}</h6>
                                </div>
                            </div>
                            <div class="card-body p-3">
                                <div class="row">
                                    <h6 class="col-7 mb-0">PENDING BALANCE</h6>
                                    <h6 class="col-5 mb-0">{{ currencyFormat(user && user.earning && user.earning.pending_balance || 0) }}</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-8">
                        <earning-card :earning="total_earning" v-if="total_earning" />

                        <earning-card :earning="earning" v-for="(earning, index) in monthly_earnings" :key="index" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import EarningCard from './earning-card'
import {ref, computed, onBeforeMount} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { formattedDate, getAllDaysInMonth, currencyFormat } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'

const route = useRoute(), router = useRouter()

const loading = ref(false)
const user_id = computed(() => route.params.id)
const user = ref(null)
const type = ref('account')
const loadingSetting = ref(false), updatedSetting = ref(false)
const validatedSetting = computed(() => {
    return !loadingSetting.value
        && (status.value != (user.value || {}).status
            || upgraded.value != ((user.value || {}).subscription ? 1 : 0)
        )
})
const status = ref(1), upgraded = ref(0)
const loadingAccount = ref(false), updatedAccount = ref(false)
const email = ref('')
const validatedAccount = computed(() => {
    return !loadingAccount.value && email.value
        && email.value !== (user.value || {}).email
})
const loadingPassword = ref(false), updatedPassword = ref(false)
const password = ref(''), password_confirmation = ref('')
const validatedPassword = computed(() => {
    return !loadingPassword.value && password.value.length >= 6
        && password.value === password_confirmation.value
})
const total_earning = ref(null), monthly_earnings = ref([])
const error_bag = ref(initErrors())
const validated = computed(() => !loading.value)

onBeforeMount(() => {
    request.fetchUser(user_id.value).then(({ data }) => {
        user.value = data.user
        status.value = data.user.status ? 1 : 0
        upgraded.value = data.user.subscription && !data.user.subscription.trial_end ? 1 : 0
        email.value = data.user.email
        parseEarning(data.user
            && data.user.earning
            && data.user.earning.payout_stats
            && data.user.earning.payout_stats.list
        )
    }).catch(({ response }) => {
        if (response && response.status === 404) {
            router.push({name: 'admin.users'})
        }
    })
})

function initErrors() {
    return {
        upgraded: '',
        email: '',
        password: '', password_confirmation: ''
    }
}

const changeTab = tab => {
    type.value = tab
}

const updateSetting = () => {
    loadingSetting.value = true
    const payload = {
        status: status.value,
        upgraded: upgraded.value,
    }
    request.updateUserSetting(user_id.value, payload).then(() =>{
        updatedSetting.value = true
        user.value.status = status.value
        user.value.subscription = upgraded.value == 1
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            }
        }
    }).finally(() => loadingSetting.value = false)
}

const updateAccount = () => {
    loadingAccount.value = true
    const payload = {
        email: email.value
    }
    request.updateUser(user_id.value, payload).then(() =>{
        updatedAccount.value = true
        user.value.email = email.value
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            }
        }
    }).finally(() => loadingAccount.value = false)
}

const checkPassword = () => {
    if (!password.value && !password_confirmation.value) {
        error_bag.value.password = ''
    } else if (password.value.length < 6 && !password_confirmation.value.length) {
        error_bag.value.password = 'The password must be at least 6 characters.'
    } else if (password.value !== password_confirmation.value) {
        error_bag.value.password = 'The password confirmation does not match.'
    } else {
        error_bag.value.password = ''
    }
}

const updatePassword = () => {
    loadingPassword.value = true
    const payload = {
        password: password.value,
        password_confirmation: password_confirmation.value
    }
    request.updateUser(user_id.value, payload).then(() => {
        updatedPassword.value = true
        password.value = password_confirmation.value = ''
    }).catch(({ response }) => {
        if (response && response.data) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    }).finally(() => loadingPassword.value = false)
}

const parseEarning = earning => {
    if (!earning) return
    try {
        let total_min, total_max
        const total = {
            id: 'total',
            title: 'All time',
            ...earning.total
        }
        Object.keys(earning.months).reverse().forEach(month => {
            !total_min && (total_min = month), total_min = Math.min(total_min, month)
            !total_max && (total_max = month), total_max = Math.max(total_max, month)
            const e = earning.months[month],
                title = formattedDate(month * 1000, false),
                date = new Date(month * 1000)
            monthly_earnings.value.push({
                id: month,
                title: title,
                from: title,
                to: formattedDate(new Date(date.getFullYear(), date.getMonth(), getAllDaysInMonth(month * 1000))),
                subscribes: {
                    total_gross: e.subscribes && e.subscribes.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.subscribes && e.subscribes.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                tips: {
                    total_gross: e.tips && e.tips.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.tips && e.tips.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                post: {
                    total_gross: e.post && e.post.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.post && e.post.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                chat_messages: {
                    total_gross: e.chat_messages && e.chat_messages.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.chat_messages && e.chat_messages.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                ref: {
                    total_gross: e.ref && e.ref.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.ref && e.ref.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                stream: {
                    total_gross: e.stream && e.stream.map(el => el.gross).reduce((a, b) => a + b, 0),
                    total_net:  e.stream && e.stream.map(el => el.net).reduce((a, b) => a + b, 0),
                },
                all: {
                    total_gross: e.total_gross,
                    total_net: e.total_net
                }
            })
        })
        total.from = formattedDate(total_min && total_min * 1000)
        total.to = formattedDate(total_max && total_max * 1000)
        total_earning.value = total
    } catch(error) {
        console.error(error)
        total_earning.value = null
        monthly_earnings.value = []
    }
}
</script>
