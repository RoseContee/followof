<template>
    <h3 class="mb-4">Upgrade</h3>

    <div class="row pt-5">
        <div class="col-12" v-if="banned">
            <div class="alert alert-danger message">
                <h5>Sorry for inconvenience.</h5>
                There is construction going on on this page.<br>
                It will come soon.
            </div>
        </div>
        <div class="col-sm-11 col-md-9 col-lg-7 col-xl-5 mx-auto" v-else-if="!succeeded && !already_subscribed">
            <div class="alert alert-danger alert-dismissible message" v-if="error_message">
                {{ error_message }}
                <button type="button" class="btn-close" @click="error_message = ''"></button>
            </div>

            <div class="alert alert-success" v-if="offer" v-html="offer.description"></div>

            <div class="membership-area">
                <label class="membership-item" v-for="(plan, index) in plans" :key="index">
                    <input type="radio" class="d-none"
                           v-model="membership" @change="error_bag.membership = ''"
                           :value="plan.id"/>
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
                                <span class="text-danger text-decoration-line-through" v-if="offer && plan.price != 0">
                                    {{ plan.price ? currencyFormat(plan.price, 0) : 'Free' }}
                                </span>
                                <span class="fs-5 ms-1">
                                    {{ (price = discountPrice(plan.price)) ? currencyFormat(price, 0) : 'Free' }}
                                </span>
                                / {{ plan.period > 1 ? plan.period : '' }} {{ plan.unit === 'month' ? 'mo' : 'yr' }}
                            </div>
                        </div>
                    </div>
                </label>
                <div class="text-danger small">{{ error_bag.membership }}</div>
            </div>
            <div class="mb-3">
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
                    <stripe-element ref="stripeElem"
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
                <button class="btn btn-primary btn-block" :disabled="!validated" @click="upgrade">
                    Upgrade Now <font-awesome-icon icon="arrow-right" />
                </button>
            </div>
        </div>
        <div class="col-12" v-else>
            <div class="alert alert-success message" v-if="succeeded">
                <h5>Thank you for subscribing.</h5>
                You have started <b>{{ (selected_plan || {}).name }}</b>.<br>
                You can cancel any time.
                <div v-if="renew_at">
                    Your new billing will start on the {{ renew_at }}
                </div>
            </div>
            <div class="alert alert-success message" v-else-if="already_subscribed">
                You are already subscribed.
            </div>
        </div>
    </div>

    <loading-view v-if="loading" />
</template>

<script setup>
import { StripeElements, StripeElement } from 'vue-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { cloneObject } from '@/lib/helpers'
import { stripeKey } from '../../../config'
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
const already_subscribed = ref (false), banned = ref(false)
const error_message = ref(''), succeeded = ref(false)
const offer = computed(() => store.getters.applied_offer)
const plans = ref([])
const membership = ref(null)
const selected_plan = computed(() => plans.value.find(el => el.id == membership.value))
const name = ref('')
const card_ready = ref(false)
const renew_at = ref('')
const error_bag = ref(initErrors())
const validated = computed(() => !loading.value && membership.value && name.value && card_ready.value)
watchEffect(() => {
    const user = store.getters.user
    name.value = (user || {}).name
    already_subscribed.value = store.getters.subscribed
})

onBeforeMount(() => {
    request.plans().then(({ data }) => {
        plans.value = data.plans
        if (!data.plans.length) {
            banned.value = true
        } else {
            const plan = data.plans.find(el => !!el.default) || data.plans[0] || {}
            membership.value = plan.id
        }
    })
})
onMounted(() => loadStripe(stripeKey).then(() => stripeLoaded.value = true))

function initErrors() {
    return {
        membership: '',
        name: '',
    }
}

function discountPrice(price) {
    const referral = cloneObject(offer.value)
    if (referral) {
        if (referral.type !== 'referral' && referral.discount_type === '$') {
            price -= referral.discount
        } else {
            price = Math.floor(price * (1 - referral.discount / 100))
        }
    }
    if (price < 0) price = 0
    return price
}

const checkCard = e => card_ready.value = e.complete

const upgrade = async () => {
    // loading.value = true

    const cardElement = stripeElem.value.stripeElement
    const data = await stripeElems.value.instance.confirmPayment({
        elements: cardElement,
    }).then(result => {
        console.log(result)
    })
    /*const { token } = await stripeElems.value.instance.createToken(cardElement)
    request.upgrade({
        membership: membership.value,
        name: name.value,
        token: token.id,
        offer: (store.getters.applied_offer || {}).referral_id,
    }).then(({ data }) => {
        succeeded.value = true
        if (store.getters.subscription) {
            renew_at.value = formattedDate(data.renew_at)
        }
        store.dispatch('clearOffer')
        store.dispatch('fetchUser')
        store.dispatch('setSubscriptionSuccess')
        router.push({name: 'dashboard'})
    }).catch(({ response }) => {
        if (response) {
            if (response.data && response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.data.message) {
                console.log(response.data)
                error_message.value = response.data.message
            }
            if (response.status === 403) {
                router.push({name: 'dashboard'})
            }
        }
    }).finally(() => loading.value = false)*/
}
</script>
