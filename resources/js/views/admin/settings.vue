<template>
    <h3 class="mb-4">Settings</h3>
    <div class="row">
        <div class="col-lg-6">
            <div class="alert alert-success alert-dismissible message" v-if="updatedSetting">
                The settings has been saved.
                <button type="button" class="btn-close" @click="updatedSetting = false"></button>
            </div>
            <h5>FollowOF Setting</h5>
            <div class="mb-3">
                <label for="contact_email">Contact Email</label>
                <input type="email" id="contact_email" class="form-control"
                       :class="{'is-invalid': error_bag.contact_email}"
                       v-model="contact_email" @input="error_bag.contact_email = ''" />
                <label for="contact_email" class="text-danger small mt-0">{{ error_bag.contact_email }}</label>
            </div>
            <div class="mb-3">
                <label for="feedback_email">Feedback Email</label>
                <input type="email" id="feedback_email" class="form-control"
                       :class="{'is-invalid': error_bag.feedback_email}"
                       v-model="feedback_email" @input="error_bag.feedback_email = ''" />
                <label for="feedback_email" class="text-danger small mt-0">{{ error_bag.feedback_email }}</label>
            </div>
            <div class="mb-3">
                <label for="chrome_store">Chrome Store</label>
                <input id="chrome_store" class="form-control"
                       :class="{'is-invalid': error_bag.chrome_store}"
                       v-model="chrome_store" @input="error_bag.chrome_store = ''" />
                <label for="chrome_store" class="text-danger small mt-0">{{ error_bag.chrome_store }}</label>
            </div>
            <div class="mb-3">
                <label for="free_period">Free Trial Period</label>
                <input type="number" id="free_period" class="form-control"
                       :class="{'is-invalid': error_bag.free_period}"
                       v-model="free_period" @input="error_bag.free_period = ''" />
                <label for="free_period" class="text-danger small mt-0">{{ error_bag.free_period }}</label>
            </div>
            <!--<div class="mb-3">
                <label for="free_follow_limit">Free Follow Limit</label>
                <input type="number" id="free_follow_limit" class="form-control"
                       :class="{'is-invalid': error_bag.free_follow_limit}"
                       v-model="free_follow_limit" @input="error_bag.free_follow_limit = ''" />
                <label for="free_follow_limit" class="text-danger small mt-0">{{ error_bag.free_follow_limit }}</label>
            </div>-->

            <hr>

            <h5>Onlyfans Setting</h5>
            <div class="mb-3">
                <label for="fetch_limit">Fetch Limit</label>
                <input type="number" id="fetch_limit" class="form-control"
                       :class="{'is-invalid': error_bag.fetch_limit}"
                       v-model="fetch_limit" @input="error_bag.fetch_limit = ''" />
                <label for="fetch_limit" class="text-danger small mt-0">{{ error_bag.fetch_limit }}</label>
                <p class="text-muted small">This is the limitation that onlyfans api can fetch subs at the moment.
                    Need to check their setting before change this value. They are using 10(max 20) for now.</p>
            </div>
            <div class="mb-3">
                <label for="scan_intervals">Scan Intervals</label>
                <p class="fst-italic">{{ scan_intervals.join(',') }}</p>
                <div class="input-group">
                    <input type="number" id="scan_intervals" class="form-control" min="1"
                           v-model="interval" />
                    <select class="form-control ms-2" v-model="interval_unit">
                        <option value="hours">hours</option>
                        <option value="days">days</option>
                        <option value="weeks">weeks</option>
                        <option value="months">months</option>
                    </select>
                    <button class="btn btn-info ms-2" @click="addInterval">Add</button>
                    <button class="btn btn-danger ms-2" @click="removeInterval">Remove</button>
                </div>
                <label for="scan_intervals" class="text-danger small mt-0">{{ error_bag.scan_intervals }}</label>
                <p class="text-muted small">This is the intervals user can select
                    on dashboard and extension for scanning subs.</p>
            </div>
            <div class="mb-3">
                <label>Follow Interval</label>
                <div class="input-group">
                    <input type="number" class="form-control"
                           :class="{'is-invalid': error_bag.follow_interval || error_bag.follow_min_interval}"
                           v-model="follow_min_interval" @input="checkFollowInterval" />
                    <div class="d-flex align-items-center mx-3"> - </div>
                    <input type="number" class="form-control"
                           :class="{'is-invalid': error_bag.follow_interval || error_bag.follow_max_interval}"
                           v-model="follow_max_interval" @input="checkFollowInterval" />
                </div>
                <label class="text-danger small mt-0">
                    {{ error_bag.follow_interval || error_bag.follow_min_interval || error_bag.follow_max_interval }}
                </label>
                <p class="text-muted small">This is min and max follow interval in milliseconds(1 second = 1000 milliseconds).
                    The extension will follow in random interval between min and max.</p>
            </div>
            <div class="d-grid">
                <button class="btn btn-primary" :disabled="!validatedSetting" @click="saveSetting">
                    <font-awesome-icon icon="spinner" spin v-if="loadingSetting" />
                    <span v-else>Save</span>
                </button>
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-lg-6">
            <hr>
        </div>
    </div>
    <div class="row mt-4">
        <div class="col-lg-6">
            <h5>Change Password</h5>
            <div class="alert alert-success alert-dismissible message" v-if="updatedPassword">
                Your password has been updated.
                <button type="button" class="btn-close" @click="updatedPassword = false"></button>
            </div>
            <div class="mb-3">
                <label for="old_password">Current Password</label>
                <input type="password" id="old_password" class="form-control"
                       :class="{'is-invalid': error_bag.old_password}"
                       v-model="old_password" @input="error_bag.old_password = ''" />
                <label for="old_password" class="invalid-feedback mt-0">{{ error_bag.old_password }}</label>
            </div>
            <div class="mb-3">
                <label for="password">Password</label>
                <input type="password" id="password" class="form-control"
                       :class="{'is-invalid': error_bag.password}"
                       v-model="password" @input="checkPassword" />
                <label for="password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
            </div>
            <div class="mb-3">
                <label for="password_confirmation">Confirm Password</label>
                <input type="password" id="password_confirmation" class="form-control"
                       :class="{'is-invalid': error_bag.password_confirmation}"
                       v-model="password_confirmation" @input="checkPassword" />
                <label for="password_confirmation" class="invalid-feedback mt-0">{{ error_bag.password_confirmation }}</label>
            </div>
            <div class="d-grid">
                <button class="btn btn-primary" :disabled="!validatedPassword" @click="updatePassword">
                    <font-awesome-icon icon="spinner" spin v-if="loadingPassword" />
                    <span v-else>Update</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const loadingSetting = ref(false), updatedSetting = ref(false)
const contact_email = ref(''), feedback_email = ref(''), chrome_store = ref('')
const free_period = ref(3)//, free_follow_limit = ref(25)
const fetch_limit = ref(10), scan_intervals = ref([])
const interval = ref(1), interval_unit = ref('hours')
const follow_min_interval = ref(30000), follow_max_interval = ref(90000)
const old_password = ref(''), password = ref(''), password_confirmation = ref('')
const error_bag = ref(initErrors())
const validatedSetting = computed(() => {
    return !loadingSetting.value
        && contact_email.value && feedback_email.value && chrome_store.value
        && free_period.value > 0 //&& free_follow_limit.value > 0
        && fetch_limit.value > 0 && scan_intervals.value.length > 0
        && 0 < follow_min_interval.value && follow_min_interval.value <= follow_max_interval.value
})
const loadingPassword = ref(false), updatedPassword = ref(false)
const validatedPassword = computed(() => {
    return !loadingPassword.value && old_password.value && password.value.length >= 6
        && password.value === password_confirmation.value
})

onBeforeMount(() => {
    request.settings().then(({ data }) => {
        contact_email.value = data.contact_email
        feedback_email.value = data.feedback_email
        chrome_store.value = data.chrome_store
        free_period.value = parseInt(data.free_period)
        //free_follow_limit.value = parseInt(data.free_follow_limit)
        fetch_limit.value = parseInt(data.fetch_limit)
        scan_intervals.value = data.scan_intervals.split(',')
        follow_min_interval.value = parseInt(data.follow_min_interval)
        follow_max_interval.value = parseInt(data.follow_max_interval)
    })
})

function initErrors() {
    return {
        contact_email: '',
        feedback_email: '',
        chrome_store: '',
        free_period: '',
        //free_follow_limit: '',
        fetch_limit: '',
        scan_intervals: '',
        follow_interval: '',
        old_password: '',
        password: '',
        password_confirmation: '',
    }
}

const addInterval = () => {
    const interval_value = `${interval.value} ${interval_unit.value}`
    if (!scan_intervals.value.includes(interval_value)) {
        scan_intervals.value.push(interval_value)
        scan_intervals.value.sort(scanIntervalsComparator)
    }
}

const removeInterval = () => {
    const interval_value = `${interval.value} ${interval_unit.value}`
    scan_intervals.value = scan_intervals.value.filter(el => el !== interval_value)
    scan_intervals.value.sort(scanIntervalsComparator)
    if (!scan_intervals.value.length) error_bag.value.scan_intervals = 'The scan intervals is required.'
    else error_bag.value.scan_intervals = ''
}

const scanIntervalsComparator = (a, b) => {
    const aVal = a.split(' '), bVal = b.split(' ')
    if (aVal[1] !== bVal[1]) {
        if (aVal[1] === 'hours') return -1
        else if (aVal[1] === 'days') {
            if (bVal[1] === 'hours') return 1
            return -1
        } else if (aVal[1] === 'weeks') {
            if (['hours', 'days'].includes(bVal[1])) return 1
            return -1
        }
        return 1
    }
    return parseInt(aVal[0]) - parseInt(bVal[0])
}

const checkFollowInterval = () => {
    if (!follow_min_interval.value) {
        error_bag.value.follow_interval = 'The follow min interval is required.'
    } else if (!follow_max_interval.value) {
        error_bag.value.follow_interval = 'The follow max interval is required.'
    } else if (follow_min_interval.value < 0 || follow_max_interval.value < 0) {
        error_bag.value.follow_interval = 'The follow interval must be positive.'
    } else if (follow_min_interval.value > follow_max_interval.value) {
        error_bag.value.follow_interval = 'Min value must be less than max value.'
    } else {
        error_bag.value.follow_interval = ''
    }
}

const saveSetting = () => {
    loadingSetting.value = true
    updatedSetting.value = false
    request.saveSetting({
        contact_email: contact_email.value,
        feedback_email: feedback_email.value,
        chrome_store: chrome_store.value,
        free_period: free_period.value,
        //free_follow_limit: free_follow_limit.value,
        fetch_limit: fetch_limit.value,
        scan_intervals: scan_intervals.value.join(','),
        follow_min_interval: follow_min_interval.value,
        follow_max_interval: follow_max_interval.value,
    }).then(() => {
        updatedSetting.value = true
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
    updatedPassword.value = false
    request.updatePassword({
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value,
    }).then(() => {
        updatedPassword.value = true
        old_password.value = password.value = password_confirmation.value = ''
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            }
        }
    }).finally(() => loadingPassword.value = false)
}
</script>
