<template>
    <div class="alert alert-success message mt-5 mb-4" v-if="pendingWithdrawal">
        The request to withdraw your referral balance ${{ pendingWithdrawal.amount }} is
        <span class="fw-bold">
            {{ pendingWithdrawal.status === 'pending'
                ? 'under review'
                : (pendingWithdrawal.status === 'verified' ? 'verified' : 'in progress') }}
        </span>.
    </div>

    <h3 class="mb-4">Referral</h3>

    <div class="alert alert-success">
        Share this link with your friends and other creators.
        By using your link they will get <span class="fw-bold">{{ referral_discount || 50 }}% off</span> for lifetime
        and you will earn <span class="fw-bold">${{ referral_credit || 50 }}</span> for each new user that upgrades
        their account.
    </div>

    <div class="row my-4">
        <div class="col-md-7 col-lg-6 col-xl-5">
            <div class="input-group">
                <div class="form-control custom-control d-flex align-items-center text-truncate">
                    {{ referral_link }}
                </div>
                <button id="copy-to-clipboard" class="btn btn-secondary" v-show="referral_link"
                        v-clipboard:copy="referral_link" v-clipboard:success="onCopy"
                        data-bs-toggle="tooltip" title="Copy to clipboard">
                    Copy
                </button>
                <button class="btn btn-primary" v-if="!referral_link"
                        :disabled="loading" @click="createReferral">
                    Create
                </button>
            </div>
        </div>
    </div>

    <h3 class="mb-3">Tracking</h3>
    <div class="d-md-flex">
        <p class="d-flex align-items-center">
            Clicks: <b class="ms-2">{{ clicks }}</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Sign ups: <b class="ms-2">{{ signups }}</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Upgrades: <b class="ms-2">{{ upgrades }}</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Balance: <b class="ms-2">{{ currencyFormat(balance) }}</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4" v-if="!pendingWithdrawal && balance > 30">
            <a href="javascript:void(0)" class="text-primary text-decoration-none"
               data-bs-toggle="modal" data-bs-target="#withdrawModal">Withdraw Balance</a>
        </p>
    </div>

    <div id="withdrawModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" v-if="!pendingWithdrawal && balance > 30">
                <div class="modal-header">
                    <h4 class="modal-title">Withdraw Funds</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="alert alert-warning alert-dismissible message" v-if="error_message">
                        {{ error_message }}
                    </div>
                    <div class="mb-3">
                        <label for="amount">Amount to withdraw (Min $30 Max ${{ Math.min(balance, 200) }})</label>
                        <input type="number" id="amount" class="form-control"
                               :class="{'is-invalid': error_bag.amount}"
                               v-model="amount" @input="checkAmount" />
                        <label for="amount" class="invalid-feedback mt-0">{{ error_bag.amount }}</label>
                    </div>
                    <div class="border p-2 mb-3" v-if="bank && !edit_bank">
                        <a href="javascript:void(0)" class="float-end" @click="edit_bank = true">Edit</a>
                        <div class="fw-bold">{{ bank.holder_name }}</div>
                        <p class="mb-0">
                            <font-awesome-icon icon="building-columns" />
                            <span class="ms-2">{{ bank.bank_name }}</span>,
                            <span class="ms-2">{{ bank.currency }}</span>,
                            <span class="ms-2">{{ bank.account_number }}</span>
                        </p>
                    </div>
                    <div v-if="!bank || edit_bank">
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
                    <div class="d-grid mb-3">
                        <button type="button" class="btn btn-primary btn-block"
                                :disabled="!validateWithdraw" @click="requestWithdraw">
                            Confirm
                        </button>
                    </div>
                    <div class="d-grid">
                        <button type="button" class="btn btn-light" data-bs-dismiss="modal">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { Tooltip, Modal } from 'bootstrap'
import { currencyFormat } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()

const loading = ref(false)
const pendingWithdrawal = ref(null), error_message = ref('')
const referral_discount = computed(() => store.getters.setting('referral_discount'))
const referral_credit = computed(() => store.getters.setting('referral_credit'))
const referral_link = ref('')
const clicks = ref(0), signups = ref(0), upgrades = ref(0)
const balance = ref(0)
const bank = ref(null)
const edit_bank = ref(true)
let bankModal
const amount = ref('')
const country = ref(''), currency = ref(''), holder_name = ref(''), bank_name = ref('')
const routing_number = ref(''), account_number = ref(''), iban = ref('')
const validateWithdraw = computed(() => {
    return !loading.value
        && amount.value && amount.value >= 30 && amount.value <= Math.min(balance.value, 200)
        && country.value && currency.value && holder_name.value && bank_name.value
        && routing_number.value && (account_number.value || iban.value)
})
let tooltip
let withdrawModal

const error_bag = ref(initErrors())

onMounted(() => {
    Promise.all([
        request.referral(), request.settings()
    ]).then(values => {
        let { data } = values[0]
        referral_link.value = data.referral_link
        clicks.value = data.clicks
        signups.value = data.signups
        upgrades.value = data.upgrades
        balance.value = data.balance
        pendingWithdrawal.value = data.withdrawal

        bank.value = values[1].data.bank
        initBankForm()
    })
    const tooltipElement = document.getElementById('copy-to-clipboard')
    tooltip = new Tooltip(tooltipElement, {
        container: 'body',
        trigger : 'hover'
    })
    const elem = document.getElementById('withdrawModal')
    withdrawModal = new Modal(elem)
    elem.addEventListener('hidden.bs.modal', event => initBankForm())
})

function initErrors() {
    return {
        amount: '',
        country: '', currency: '', holder_name: '', bank_name: '',
        routing_number: '', account_number: '', iban: ''
    }
}

function initBankForm() {
    if (bank.value) edit_bank.value = false
    country.value = (bank.value || {}).country
    currency.value = (bank.value || {}).currency
    holder_name.value = (bank.value || {}).holder_name
    bank_name.value = (bank.value || {}).bank_name
    routing_number.value = (bank.value || {}).routing_number
    account_number.value = (bank.value || {}).account_number
    iban.value = (bank.value || {}).iban
}

const onCopy = () => {
    document.querySelector('.tooltip-inner').innerHTML = 'Copied!'
    tooltip.update()
}

const createReferral = () => {
    loading.value = true
    request.createReferral().then(({ data }) => {
        referral_link.value = data.referral_link
    }).finally(() => loading.value = false)
}

const checkAmount = () => {
    if (amount.value < 30 || amount.value > Math.min(balance.value, 200)) {
        error_bag.value.amount = 'The withdraw amount must be between 30 and 200.'
    } else {
        error_bag.value.amount = ''
    }
}

const requestWithdraw = () => {
    loading.value = true
    const payload = {
        amount: amount.value,
        country: country.value,
        currency: currency.value,
        holder_name: holder_name.value,
        bank_name: bank_name.value,
        routing_number: routing_number.value,
        account_number: account_number.value,
        iban: iban.value,
    };
    request.requestWithdraw(payload).then(({ data }) => {
        balance.value = data.balance
        pendingWithdrawal.value = {
            amount: amount.value,
            status: 'pending'
        }
        withdrawModal.hide()
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.data.message) {
                error_message.value = response.data.message
            }
        }
    }).finally(() => loading.value = false)
}
</script>
