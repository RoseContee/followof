<template>
    <div class="container">
        <div class="row pt-5">
            <div class="col-sm-11 col-md-8 col-lg-6 col-xl-5 mx-auto">
                <div class="card shadow mt-5">
                    <div class="card-body">
                        <div class="alert alert-success" v-if="ref_by">
                            <b>You've received a 50% LIFETIME DISCOUNT</b>
                            because you got referred by <b>{{ ref_by }}</b>
                        </div>

                        <div class="membership-area">
                            <label class="membership-item" v-for="(plan, index) in plans" :key="index">
                                <input type="radio" name="membership" class="d-none"
                                       v-model="membership" @change="error_bag.membership = ''"
                                       :value="plan.id"/>
                                <div class="membership-card">
                                    <h5 class="mb-3">{{ plan.name }}</h5>
                                    <div class="row">
                                        <div class="col-sm-8">
                                            <p class="mb-2">{{ plan.description }}</p>
                                            <p class="mb-0">Cancel anytime with one click</p>
                                        </div>
                                        <div class="col-sm-4 text-end">
                                            <span class="text-danger text-decoration-line-through" v-if="ref_by">
                                                {{ currencyFormat(plan.original_price, 0) }}
                                            </span>
                                            <span class="fs-5 ms-1">
                                                {{ currencyFormat(ref_by && plan.price || plan.original_price, 0) }}
                                            </span> / mo
                                        </div>
                                    </div>
                                </div>
                            </label>
                            <div class="text-danger small">{{ error_bag.membership }}</div>
                        </div>
                        <div class="card-area" v-if="cards.length && !other_card">
                            <div class="card-item" v-for="(item, index) in cards" :key="index">
                                <label class="form-check d-flex align-items-center">
                                    <input type="radio" name="card" class="form-check-input me-2"
                                           v-model="card" @change="error_bag.card = ''"
                                           :value="item.stripe_id">
                                    <img :src="asset(`/images/cards/${item.brand_icon}`)" alt="{{ item.brand }}"
                                         class="me-2" style="width: 40px;">
                                    **** **** **** {{ item.last4 }}
                                </label>
                                <a href="javascript:void(0)" class="text-danger small"
                                   @click="removeCard(item.stripe_id)">
                                    Delete
                                </a>
                            </div>
                            <div class="text-danger small">{{ error_bag.card }}</div>
                            <p class="text-center">
                                <a href="javascript:void(0)" class="text-primary"
                                   @click="other_card = true">Use other card</a>
                            </p>
                        </div>
                        <div v-if="other_card">
                            <div class="mb-3">
                                <label for="name" class="form-label">
                                    <span class="fw-bold">Your name</span>
                                    <span class="small ms-1">(for billing purposes, your name stays anonymous)</span>
                                </label>
                                <input id="name" class="form-control" :class="{'is-invalid': error_bag.name}"
                                       v-model="name" @input="error_bag.name = ''"
                                       placeholder="Aishah Doe" />
                                <label for="name" class="text-danger small">{{ error_bag.name }}</label>
                            </div>
                            <div class="mb-3">
                                <stripe-elements v-if="stripeLoaded"
                                                 v-slot="{ elements, instance }"
                                                 ref="stripeElems"
                                                 :stripe-key="stripeKey"
                                >
                                    <stripe-element
                                        ref="stripeElem"
                                        :elements="elements"
                                        :options="cardOptions"
                                        @change="checkCard"
                                    />
                                </stripe-elements>
                            </div>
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
                </div>
            </div>
        </div>
    </div>

    <loading-view v-if="loading" />
</template>

<script setup>
import LoadingView from '../../partials/loading'
import { StripeElements, StripeElement } from 'vue-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { stripeKey } from '../../../config'
const stripeLoaded = ref()
const stripeElems = ref()
const stripeElem = ref()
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
const connectStripe = () => {
    loadStripe(stripeKey).then(() => stripeLoaded.value = true)
}

import { ref, computed, watchEffect, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { asset, currencyFormat } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const me = computed(() => store.getters.user)
watchEffect(() => {
    if (me.value) {
        if (me.value.subscription) router.push({name: 'dashboard'})
        else ref_by.value = me.value.ref_by
    }
})


const loading = ref(true)
const ref_by = ref()
const membership = ref(), card = ref(), name = ref()
const plans = ref([]), cards = ref([])
const other_card = ref(), card_ready = ref()
const validated = computed(() => {
    return membership.value
        && ((!other_card.value && card.value)
            || (other_card.value && name.value && card_ready.value)
        )
})
watchEffect(() => {
    if (other_card.value) connectStripe()
})

onBeforeMount(() => {
    request.prerequisiteUpgrade().then(({ data }) => {
        if (!data.plans.length) return router.push({name: 'dashboard'})
        ref_by.value = data.ref_by
        name.value = data.name
        plans.value = data.plans
        const default_plan =  data.plans.find(el => !!el.default) || data.plans[0]
        membership.value = default_plan.id
        cards.value = data.cards
        if (data.cards.length) card.value = data.cards[0].stripe_id
        else other_card.value = true

        loading.value = false
    })
})

const error_bag = ref(initErrors())
function initErrors() {
    return {
        membership: '',
        card: '',
        name: '',
    }
}

const removeCard = stripe_id => {
    request.removeCard({stripe_id: stripe_id}).then(() => {
        cards.value = cards.value.filter(el => el.stripe_id !== stripe_id)
        if (!cards.value.length) other_card.value = true
        else if (!card.value) card.value = cards.value[0].stripe_id
    })
}

const checkCard = e => card_ready.value = e.complete

const upgrade = () => {
    const cardElement = stripeElem.value.stripeElement
    stripeElems.value.instance.createToken(cardElement).then(result => {
        console.log(result)
    })
}
</script>
