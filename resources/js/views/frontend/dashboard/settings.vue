<template>
    <div class="alert alert-success" v-if="canceled">
        Your subscription has been canceled.
    </div>

    <h3 class="mb-4">Settings</h3>

    <div class="row">
        <div class="col-sm-8 col-md-7 col-lg-6">
            <div>
                <h5>Account</h5>
                <div v-if="!subscription || subscription.trial_end">
                    <!--<p>Free Account, limited to {{ free_follow_limit }} follows.</p>-->
                    <p v-if="(subscription || {}).trial_end">
                        <span v-if="trial_end">
                            Unlimited Free Trial Remaining:
                            <span class="text-success fw-bold">{{ countdown(trial_end) }}</span>
                        </span>
                        <span v-else>
                            Unlimited Free Trial has expired.
                        </span>
                    </p>
                    <p v-else-if="trial_start">
                        Unlimited Free Trial has expired.
                    </p>
                    <button class="btn btn-primary" @click="router.push({name: 'upgrade'})">
                        UPGRADE TO UNLIMITED
                    </button>
                </div>
                <div v-else>
                    <h5>
                        Unlimited Follows -
                        <span class="text-success fw-bold" v-if="subscription.active">Active</span>
                        <span class="text-danger fw-bold" v-else>Canceled</span>
                    </h5>
                    <div v-if="subscription.expires_on">
                        <div v-if="subscription.active">
                            <p class="text-muted small">
                                Next Rebill, on {{ formattedDate(subscription.expires_on) }} - ${{ subscription.price }}
                            </p>
                            <button class="btn btn-default" data-bs-toggle="modal" data-bs-target="#cancelBillModel">
                                Cancel My Subscription
                            </button>
                        </div>
                        <div v-else>
                            <p class="text-muted small mb-1">
                                Unlimited ends, on {{ formattedDate(subscription.expires_on) }}
                            </p>
                            <p>Click below to make sure you don't lose your unlimited follows!</p>
                            <button class="btn btn-primary" @click="router.push({name: 'upgrade'})">
                                Renew subscription
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <hr>

            <div>
                <h5 class="mb-3">Account Information</h5>
                <div class="alert alert-success alert-dismissible message" v-if="updatedAccount">
                    Your account information has been updated.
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
                    Your password has been updated.
                    <button type="button" class="btn-close" @click="updatedPassword = false"></button>
                </div>
                <div class="mb-3">
                    <input type="password" id="old-password" class="form-control"
                           :class="{'is-invalid': error_bag.old_password}"
                           v-model="old_password" @input="error_bag.old_password = ''"
                           placeholder="Old password">
                    <label for="old-password" class="invalid-feedback mt-0">{{ error_bag.old_password }}</label>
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

            <hr>

            <div>
                <h5>Bank Information <span class="text-muted small">(for referral income payouts)</span></h5>
                <div class="alert alert-success alert-dismissible message" v-if="addedBank">
                    Your bank information has been added.
                    <button type="button" class="btn-close" @click="addedBank = false"></button>
                </div>
                <div class="alert alert-success alert-dismissible message" v-if="updatedBank">
                    Your bank information has been updated.
                    <button type="button" class="btn-close" @click="updatedBank = false"></button>
                </div>
                <div class="alert alert-warning alert-dismissible message" v-if="deletedBank">
                    Your bank information has been deleted.
                    <button type="button" class="btn-close" @click="deletedBank = false"></button>
                </div>
                <div class="border p-2 mb-3" v-if="bank">
                    <div class="fw-bold">{{ bank.holder_name }}</div>
                    <p class="mb-0">
                        <font-awesome-icon icon="building-columns" />
                        <span class="ms-2">{{ bank.bank_name }}</span>,
                        <span class="ms-2">{{ bank.currency }}</span>,
                        <span class="ms-2">{{ bank.account_number }}</span>
                    </p>
                </div>
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#bankModal">
                    {{ bank && 'Edit' || 'Add'}} Bank
                </button>
                <button class="btn btn-danger ms-3" @click="deleteBank" v-if="bank">Delete</button>
            </div>

            <hr>

            <div class="d-flex justify-content-between">
                <button class="btn btn-default" @click="router.push({name: 'logout'})">
                    Logout
                </button>
                <button class="btn btn-danger"
                        :disabled="subscription && subscription.active && subscription.expires_on"
                        data-bs-toggle="modal" data-bs-target="#deleteModal">
                    Delete Account
                </button>
            </div>
        </div>
    </div>

    <div id="cancelBillModel" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content"
                 v-if="subscription && subscription.expires_on">
                <div class="modal-header">
                    <h4 class="modal-title fw-normal">Cancel Subscription</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <p>Are you sure you want to cancel your current subscription?
                        You will lose your current subscription discount!</p>
                    <p>
                        If you are having any issues or have ideas for additional features
                        we could add to improve this tool for you please
                        <a href="javascript:void(0)" @click="gotoContact"
                           class="text-primary text-decoration-none">
                            contact us
                        </a>
                    </p>
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-default" @click="cancelSubscription">
                        Yes - Cancel my subscription
                    </button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">
                        No
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div id="bankModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">{{ bank && 'Update' || 'Add' }} Bank information</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label for="country">Country of Bank Account</label>
                        <input id="country" class="form-control"
                               :class="{'is-invalid': error_bag.country}"
                               v-model="country" @input="error_bag.country = ''" />
                        <label for="country" class="invalid-feedback mt-0">{{ error_bag.country }}</label>
                        <p class="text-muted small mb-0">
                            We will convert funds to the local currency of that country
                        </p>
                    </div>
                    <div class="mb-3">
                        <label for="currency">Currency</label>
                        <input id="currency" class="form-control"
                               :class="{'is-invalid': error_bag.currency}"
                               v-model="currency" @input="error_bag.currency = ''" />
                        <label for="currency" class="invalid-feedback mt-0">{{ error_bag.currency }}</label>
                    </div>
                    <div class="mb-3">
                        <label for="holder_name">Full name of the account holder</label>
                        <input id="holder_name" class="form-control"
                               :class="{'is-invalid': error_bag.holder_name}"
                               v-model="holder_name" @input="error_bag.holder_name = ''" />
                        <label for="holder_name" class="invalid-feedback mt-0">{{ error_bag.holder_name }}</label>
                    </div>
                    <div class="mb-3">
                        <label for="bank_name">Bank Name</label>
                        <input id="bank_name" class="form-control"
                               :class="{'is-invalid': error_bag.bank_name}"
                               v-model="bank_name" @input="error_bag.bank_name = ''" />
                        <label for="bank_name" class="invalid-feedback mt-0">{{ error_bag.bank_name }}</label>
                    </div>
                    <div class="mb-3">
                        <label for="routing_number">ACH Routing Number / Sort Code</label>
                        <input id="routing_number" class="form-control"
                               :class="{'is-invalid': error_bag.routing_number}"
                               v-model="routing_number" @input="error_bag.routing_number = ''" />
                        <label for="routing_number" class="invalid-feedback mt-0">{{ error_bag.routing_number }}</label>
                    </div>
                    <div class="mb-3">
                        <label for="account_number">Account Number</label>
                        <input id="account_number" class="form-control"
                               :class="{'is-invalid': error_bag.account_number}"
                               v-model="account_number" @input="error_bag.account_number = ''" />
                        <label for="account_number" class="invalid-feedback mt-0">{{ error_bag.account_number }}</label>
                    </div>
                    <div class="mb-3">
                        Or
                    </div>
                    <div class="mb-3">
                        <label for="iban">IBAN</label>
                        <input id="iban" class="form-control"
                               :class="{'is-invalid': error_bag.iban}"
                               v-model="iban" @input="error_bag.iban = ''" />
                        <label for="iban" class="invalid-feedback mt-0">{{ error_bag.iban }}</label>
                    </div>
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-primary" :disabled="!validatedBank" @click="submitBank">
                        {{ bank && 'Update' || 'Add' }}
                    </button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div id="deleteModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content"
                 v-if="!subscription || !subscription.active || !subscription.expires_on">
                <div class="modal-header">
                    <h4 class="modal-title">Delete Account</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    Are you sure to close your account?
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-danger" @click="closeAccount">Yes</button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">No</button>
                </div>
            </div>
        </div>
    </div>

    <loading-view v-if="loading" />
</template>

<script setup>
import { ref, computed, onMounted, watchEffect } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { Modal } from 'bootstrap'
import { formattedDate, countdown } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const loading = ref(false), canceled = ref(false)
const subscription = computed(() => store.getters.subscription)
const trial_start = computed(() => (store.getters.user || {}).trial_start), trial_end = ref(0)
//const free_follow_limit = computed(() => store.getters.setting('free_follow_limit'))
const loadingAccount = ref(false), updatedAccount = ref(false)
const email = ref('')
const validatedAccount = computed(() => {
    return !loadingAccount.value && email.value
        && email.value !== (store.getters.user || {}).email
})
const loadingPassword = ref(false), updatedPassword = ref(false)
const old_password = ref(''), password = ref(''), password_confirmation = ref('')
const validatedPassword = computed(() => {
    return !loadingPassword.value && old_password.value && password.value.length >= 6
        && password.value === password_confirmation.value
})
const loadingBank = ref(false), addedBank = ref(false), updatedBank = ref(false), deletedBank = ref(false)
const bank = ref(null)
let bankModal
const country = ref(''), currency = ref(''), holder_name = ref(''), bank_name = ref('')
const routing_number = ref(''), account_number = ref(''), iban = ref('')
const validatedBank = computed(() => {
    return !loadingBank.value
        && country.value && currency.value && holder_name.value && bank_name.value
        && routing_number.value && (account_number.value || iban.value)
        && (!bank.value
            || currency.value !== bank.value.currency
            || country.value !== bank.value.country
            || holder_name.value !== bank.value.holder_name
            || bank_name.value !== bank.value.bank_name
            || routing_number.value !== bank.value.routing_number
            || account_number.value !== bank.value.account_number
            || iban.value !== bank.value.iban
        )
})
let cancelModal, deleteModal

const error_bag = ref(initErrors())

const startCountdown = time => {
    if ((trial_end.value = time)) {
        setTimeout(() => startCountdown(time - 1), 1000)
    }
}
watchEffect(() => {
    if ((store.getters.subscription || {}).trial_end) {
        startCountdown((store.getters.subscription || {}).trial_end)
    }
})

onMounted(() => {
    request.settings().then(({ data }) => {
        email.value = data.email
        bank.value = data.bank
        initBankForm()
    })
    let elem = document.getElementById('cancelBillModel')
    if (elem) cancelModal = new Modal(elem)
    elem = document.getElementById('bankModal')
    if (elem) {
        bankModal = new Modal(elem)
        elem.addEventListener('hidden.bs.modal', event => initBankForm())
    }
    elem = document.getElementById('deleteModal')
    if (elem) deleteModal = new Modal(elem)
})

function initErrors() {
    return {
        email: '',
        old_password: '', password: '', password_confirmation: '',
        country: '', currency: '', holder_name: '', bank_name: '',
        routing_number: '', account_number: '', iban: ''
    }
}

function initBankForm() {
    country.value = bank.value && bank.value.country || ''
    currency.value = bank.value && bank.value.currency || ''
    holder_name.value = bank.value && bank.value.holder_name || ''
    bank_name.value = bank.value && bank.value.bank_name || ''
    routing_number.value = bank.value && bank.value.routing_number || ''
    account_number.value = bank.value && bank.value.account_number || ''
    iban.value = bank.value && bank.value.iban || ''
}

const updateAccount = () => {
    loadingAccount.value = true
    const payload = {
        email: email.value
    }
    request.updateAccount(payload).then(() =>{
        store.dispatch('updateUser', payload)
        updatedAccount.value = true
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
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value
    }
    request.updatePassword(payload).then(() => {
        updatedPassword.value = true
    }).catch(({ response }) => {
        if (response && response.data) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    }).finally(() => loadingPassword.value = false)
}

const submitBank = () => {
    loadingBank.value = true
    const payload = {
        country: country.value,
        currency: currency.value,
        holder_name: holder_name.value,
        bank_name: bank_name.value,
        routing_number: routing_number.value,
        account_number: account_number.value,
        iban: iban.value,
    };
    (bank.value && request.updateBank(payload) || request.addBank(payload)).then(() => {
        deletedBank.value = false
        if (bank.value) updatedBank.value = true
        else addedBank.value = true
        bank.value = payload
        bankModal.hide()
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            }
        }
    }).finally(() => loadingBank.value = false)
}

const deleteBank = () => {
    request.deleteBank().then(() => {
        addedBank.value = updatedBank.value = false
        deletedBank.value = true
        bank.value = null
        initBankForm()
    })
}

const closeAccount = () => {
    if (subscription && subscription.active && subscription.expires_on) {
        deleteModal.hide()
        return
    }
    request.closeAccount().finally(() => deleteModal.hide())
}

const gotoContact = () => {
    cancelModal.hide()
    router.push({name: 'feedback'})
}

const cancelSubscription = () => {
    if (!subscription || !subscription.expires_on) return
    loading.value = true
    request.cancelSubscription().then(({ data }) => {
        store.dispatch('updateUser', {
            subscription: {
                ...subscription.value,
                active: false
            }
        })
        canceled.value = true
    }).finally(() => {
        loading.value = false
        cancelModal.hide()
    })
}
</script>
