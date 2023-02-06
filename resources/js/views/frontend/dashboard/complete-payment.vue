<template>
    <h3 class="mb-4">Complete your payment</h3>

    <div class="row pt-5">
        <div class="col-sm-11 col-md-9 col-lg-7 col-xl-5 mx-auto" v-if="!succeeded">
            <div class="alert alert-danger alert-dismissible message" v-if="error_message">
                {{ error_message }}
                <button type="button" class="btn-close" @click="error_message = ''"></button>
            </div>

            <div class="membership-area">
                <label class="membership-item">
                    <div class="membership-card">
                        <h5 class="mb-3">Unlimited Membership Monthly Access</h5>
                        <div class="row">
                            <div class="col-sm-8">
                                <ul class="what-can my-0">
                                    <li class="fs-1">Follow unlimited users</li>
                                    <li class="fs-1">Advice and Tips from 0.02% Creators</li>
                                    <li class="fs-1">Premium Support</li>
                                    <li class="fs-1">Cancel anytime with one click</li>
                                    <li class="custom-list fs-1">🎁 Bonus - Timewaster inbox helper included!</li>
                                </ul>
                            </div>
                            <div class="col-sm-4 text-end">
                                <span class="fs-5 ms-1">{{ currencyFormat(amount, 0) }}</span>
                            </div>
                        </div>
                    </div>
                </label>
            </div>
            <div class="mb-3" v-if="default_card && card">
                <div class="border border-primary d-flex align-items-center rounded p-2">
                    <img :src="card.brand_icon" :alt="card.brand" style="height: 26px;" />
                    <span class="ms-2">XXXX XXXX XXXX {{ card.last4 }}</span>
                </div>
                <div class="text-center mt-2">
                    <a href="javascript:void(0);" @click="default_card = false">Use another card</a>
                </div>
            </div>
            <div class="mb-3" v-if="!default_card">
                <label for="name" class="form-label">
                    <span class="fw-bold">Your name</span>
                    <span class="small ms-1">(for billing purposes, your name stays anonymous)</span>
                </label>
                <input id="name" class="form-control" :class="{'is-invalid': error_bag.name}"
                       v-model="name" @input="error_bag.name = ''"
                       placeholder="Your Name" />
                <label for="name" class="text-danger small">{{ error_bag.name }}</label>
            </div>
            <div class="mb-3">
                <stripe-elements v-if="stripeLoaded"
                                 v-slot="{ elements, instance }"
                                 ref="stripeElems"
                                 :stripe-key="stripeKey"
                >
                    <stripe-element v-if="!default_card"
                                    ref="stripeElem"
                                    :elements="elements"
                                    :options="cardOptions"
                                    @change="checkCard"
                    />
                </stripe-elements>
            </div>
            <p class="text-muted mb-4">
                <span class="text-success"><font-awesome-icon icon="shield-halved" /></span>
                100% secure checkout powered by <span class="fw-bold">stripe</span>.
            </p>
            <div class="d-grid">
                <button class="btn btn-primary btn-block" :disabled="!validated" @click="completePayment">
                    Pay <font-awesome-icon icon="arrow-right" />
                </button>
            </div>
            <div class="d-flex justify-content-between mt-3">
                <a href="javascript:void(0);" @click="payLater">Not now</a>
                <a href="javascript:void(0);" class="text-danger" @click="cancelPayment">Cancel</a>
            </div>
        </div>
        <div class="col-12" v-else>
            <div class="alert alert-success message">
                <h5>Your payment has been successfully completed.</h5>
            </div>
        </div>
    </div>

    <loading-view v-if="loading" />
</template>

<script setup>
import { StripeElements, StripeElement } from 'vue-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { cloneObject } from '@/lib/helpers'
const stripeKey = ref(null)
const stripeLoaded = ref(false)
const stripeElems = ref(null)
const stripeElem = ref(null)
const cardOptions = ref({
    classes: {
        base: 'stripe-elements-container'
    },
    style: {
        base: {
            backgroundColor: '#f1f4f9',
            fontSize: '16px',
        }
    },
})

import { ref, computed, watchEffect, onBeforeMount, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { currencyFormat, formattedDate } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const loading = ref(false)
const error_message = ref(''), succeeded = ref(false)
const client_secret = ref(null), amount = ref(0)
const default_card = ref(true)
const card = ref(null)
const name = ref('')
const card_ready = ref(false)
const error_bag = ref(initErrors())
const validated = computed(() => {
    return !loading.value
        && ((default_card.value && card.value) || (name.value && card_ready.value))
})

watchEffect(() => name.value = (store.getters.user || {}).name)
watchEffect(() => {
    if (stripeKey.value) {
        loadStripe(stripeKey.value).then(() => stripeLoaded.value = true)
    }
})

onBeforeMount(() => {
    request.pendingPayment().then(({ data }) => {
        if (!data.client_secret) {
            store.dispatch('cancelPendingPayment')
            router.push({name: 'dashboard'})
            return
        }
        client_secret.value = data.client_secret
        amount.value = data.amount
        default_card.value = !!(card.value = data.card)
        stripeKey.value = data.stripeKey
    })
})

function initErrors() {
    return {
        name: '',
    }
}

const checkCard = e => card_ready.value = e.complete

const completePayment = async () => {
    loading.value = true
    const stripe = stripeElems.value.instance
    let paymentMethod
    if (default_card.value && card.value) {
        paymentMethod = card.value.id
    } else {
        const cardElement = stripeElem.value.stripeElement
        const result = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
            billing_details: {name: name.value},
        })
        if (!(paymentMethod = result && result.paymentMethod && result.paymentMethod.id)) {
            error_message.value = result.error && result.error.message || 'Please check your card info.'
            return loading.value = false
        }
    }
    const result = await stripe.confirmCardPayment(client_secret.value, {
        payment_method: paymentMethod
    })
    if(result && result.paymentIntent && result.paymentIntent.id) {
        succeeded.value = true
        store.dispatch('cancelPendingPayment')
        setTimeout(() => {
            router.push({name: 'dashboard'})
        }, 2000)
    } else {
        error_message.value = result.error.message || 'Please check your card info.'
    }
    loading.value = false
}

const payLater = () => {
    store.dispatch('cancelPendingPayment', 'temporary')
    router.push({name: 'dashboard'})
}

const cancelPayment = () => {
    store.dispatch('cancelPendingPayment')
    router.push({name: 'dashboard'})
}
</script>
