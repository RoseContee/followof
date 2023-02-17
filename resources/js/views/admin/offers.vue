<template>
    <h3 class="mb-4">Subscription offers</h3>
    <div class="alert alert-success alert-dismissible message" v-if="updatedPrices">
        The prices have been saved.
        <button type="button" class="btn-close" @click="updatedPrices = false"></button>
    </div>
    <div class="alert alert-danger alert-dismissible message" v-if="error_price_message">
        {{ error_price_message }}
        <button type="button" class="btn-close" @click="error_price_message = ''"></button>
    </div>
    <div class="row">
        <div class="col-12">
            <label for="referral_discount" class="text-warning small mb-2" v-if="referral_discount === 100">
                This offer will not charge because discount is same with base price. Are you okay?
            </label>
        </div>
        <div class="col-md-4 col-lg-4 col-xl-3">
            <div class="row">
                <div class="col-sm-6 col-md-12">
                    <div class="input-group">
                        <label for="base_price" class="input-group-text bg-white border-0 ps-0 pe-1">
                            <b class="me-2">Base Price</b> $
                        </label>
                        <input type="number" id="base_price" class="form-control custom-control" min="0"
                               v-model="base_price" @input="checkPrices" />
                        <label for="base_price" class="input-group-text bg-white border-0 ps-1 pe-0">
                            / {{ base_period > 1 ? base_period : '' }}{{ base_unit === 'year' ? 'yr' : 'mo' }}
                        </label>
                    </div>
                    <label for="base_price" class="text-danger small">{{ error_bag.base_price }}</label>
                </div>
            </div>
        </div>
        <div class="col-md-4 col-lg-4 col-xl-3">
            <div class="row">
                <div class="col-sm-6 col-md-12">
                    <div class="input-group">
                        <label for="referral_discount" class="input-group-text bg-white border-0 px-0">
                            <b class="me-2">Referral discount</b>
                        </label>
                        <input type="number" id="referral_discount" class="form-control custom-control" min="0" max="100"
                               v-model="referral_discount" @input="checkPrices"/>
                        <label for="referral_discount" class="input-group-text bg-white border-0 ps-1 pe-0">%</label>
                    </div>
                    <label for="referral_discount" class="text-danger small">{{ error_bag.referral_discount }}</label>
                </div>
            </div>
        </div>
        <div class="col-md-4 col-lg-4 col-xl-3">
            <div class="row">
                <div class="col-sm-6 col-md-12">
                    <div class="input-group">
                        <label for="referral_credit" class="input-group-text bg-white border-0 ps-0 pe-1">
                            <b class="me-2">Referral credit</b> $
                        </label>
                        <input type="number" id="referral_credit" class="form-control custom-control" min="0"
                               v-model="referral_credit" @input="checkPrices"/>
                    </div>
                    <label for="referral_credit" class="text-danger small">{{ error_bag.referral_credit }}</label>
                </div>
            </div>
        </div>
        <div class="col-sm-6 col-md-12 col-lg-12 col-xl-2 text-end text-xl-start">
            <button class="btn btn-primary" :disabled="!validatedPrice" @click="savePrices">Save</button>
        </div>
    </div>

    <hr>

    <div v-for="(offer, index) in offers" :key="index">
        <div class="row mt-4">
            <div class="col-xl-10">
                <div class="row">
                    <div class="col-xl-6 mt-2">
                        <b>URL: </b>
                        <a :href="getURL(offer.code)" target="_blank">{{ getURL(offer.code) }}</a>
                    </div>
                    <div class="col-md-4 col-xl-2 mt-2">
                        <b>Price: </b>
                        {{ (offer.discount_type === '$' ? '$' : '') + offer.discount + (offer.discount_type === '%' ? '%' : '') }}
                    </div>
                    <div class="col-md-2 col-xl-2 mt-2">
                        <span class="text-muted fw-bold" v-if="offer.deleted_at">Pause</span>
                        <span class="text-dark fw-bold" v-else>Active</span>
                    </div>
                    <div class="col-md-2 col-xl-2 mt-2">
                        <div v-if="!offer.deleted_at">
                            <div v-if="offer.default">
                                <div class="text-success fw-bold">
                                    Default
                                </div>
                                <a href="javascript:void(0)" class="text-danger small"
                                   @click="updateOffer(offer.id, 'disable-default')">
                                    Disable default
                                </a>
                            </div>
                            <a href="javascript:void(0)" v-else
                               @click="updateOffer(offer.id, 'default')">
                                Make default
                            </a>
                        </div>
                    </div>
                    <div class="col-12 mt-3">
                        <b>Description: </b>{{ offer.description }}
                    </div>
                </div>
            </div>
            <div class="col-xl-2 mt-2">
                <button class="btn btn-warning px-1 py-0" v-if="!offer.deleted_at"
                        @click="updateOffer(offer.id, 'pause')">
                    <font-awesome-icon icon="ban" />
                </button>
                <button class="btn btn-primary px-1 py-0 ms-2" v-else
                        @click="updateOffer(offer.id, 'active')">
                    <font-awesome-icon icon="check" />
                </button>
                <button class="btn btn-danger px-1 py-0 ms-2"
                        data-bs-toggle="modal" data-bs-target="#deleteModal"
                        @click="edit = offer.id">
                    <font-awesome-icon icon="trash" />
                </button>
            </div>
        </div>
        <hr>
    </div>

    <div class="mt-4">
        <h6>New Offer</h6>
        <div class="alert alert-danger alert-dismissible message" v-if="error_offer_message">
            {{ error_offer_message }}
            <button type="button" class="btn-close" @click="error_offer_message = ''"></button>
        </div>
        <div class="row">
            <div class="col-xl-10">
                <div class="row">
                    <div class="col-12">
                        <label for="amount" class="text-warning small"
                               v-if="(discount_type === 'fixed' && amount === base_price) || (discount_type === 'percent' && amount >= 100)">
                            This offer will not charge because discount is same with base price. Are you okay?
                        </label>
                    </div>
                    <div class="col-md-12 col-xl-6 mt-2">
                        <div class="input-group">
                            <label for="link" class="input-group-text bg-white border-0 px-0">
                                {{ domain }}/
                            </label>
                            <input id="link" class="form-control custom-control"
                                   :class="{'is-invalid': error_bag.link}"
                                   v-model="link" @input="checkLink"/>
                        </div>
                        <label for="link" class="text-danger small">{{ error_bag.link }}</label>
                    </div>
                    <div class="col-8 col-sm-5 col-md-4 col-xl-4 mt-2">
                        <div class="input-group">
                            <label for="discount_type" class="input-group-text bg-white border-0 ps-0">Discount</label>
                            <select id="discount_type" class="form-control custom-control"
                                    v-model="discount_type">
                                <option value="fixed">Fixed Price</option>
                                <option value="percent">Percent Price</option>
                            </select>
                        </div>
                        <label for="discount_type" class="text-danger small">{{ error_bag.discount_type }}</label>
                    </div>
                    <div class="col-6 col-sm-4 col-md-3 col-xl-2 mt-2">
                        <div class="input-group">
                            <label for="amount"
                                   class="input-group-text bg-white border-0 ps-0 pe-1" v-if="discount_type === 'fixed'">
                                $
                            </label>
                            <input type="number" id="amount" class="form-control custom-control" min="0"
                                   :class="{'is-invalid': error_bag.amount}"
                                   v-model="amount" @input="checkAmount"/>
                            <label for="amount"
                                   class="input-group-text bg-white border-0 ps-1 pe-0" v-if="discount_type === 'percent'">
                                %
                            </label>
                        </div>
                        <label for="amount" class="text-danger small">{{ error_bag.amount }}</label>
                    </div>
                </div>
                <div class="col-12 mt-2">
                    <label for="description">Description</label>
                    <input id="description" class="form-control custom-control"
                           :class="{'is-invalid': error_bag.description}"
                           v-model="description"/>
                    <label for="description" class="text-danger small">{{ error_bag.description }}</label>
                </div>
            </div>
            <div class="col-xl-2 text-end text-xl-start mt-2">
                <button class="btn btn-primary" :disabled="!validatedOffer" @click="addOffer">Add New Offer</button>
            </div>
        </div>
        <hr>
    </div>

    <div id="deleteModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Delete Offer</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    Are you sure to delete this offer?
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-danger" @click="deleteOffer">Yes</button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">No</button>
                </div>
            </div>
        </div>
    </div>

    <loading-view v-if="loading"/>
</template>

<script setup>
import { ref, computed, onBeforeMount, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { root_dir } from '../../config'
import { Modal } from 'bootstrap'
import { trimEnd } from 'lodash'
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const loading = ref(false), domain = ref(location.origin)
const updatedPrices = ref(false), error_price_message = ref('')
const base_plan = ref(null), base_price = ref(null), base_period = ref(null), base_unit = ref(null)
const referral_discount = ref(null), referral_credit = ref(null)
const validatedPrice = computed(() => {
    return !loading.value && base_price.value > 0 && referral_discount.value >= 0 && referral_credit.value >= 0
})
const offers = computed(() => store.getters['admin/data'])
const edit = ref(null), error_offer_message = ref('')
const link = ref(''), discount_type = ref('fixed'), amount = ref(''), description = ref('')
const validatedOffer = computed(() => {
    return !loading.value
        && link.value && !error_bag.value.link
        && amount.value >= 0 && description.value
})
const error_bag = ref(initErrors())
let deleteModal

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.referrals().then(({ data }) => {
        if (data.plan) {
            base_plan.value = data.plan.id
            base_price.value = data.plan.price
            base_period.value = data.plan.period
            base_unit.value = data.plan.unit
        }
        if (data.settings) {
            referral_discount.value = data.settings.referral_discount
            referral_credit.value = data.settings.referral_credit
        }
        if (data.offers) store.dispatch('admin/setData', data.offers)
    })
})

onMounted(() => {
    deleteModal = new Modal(document.getElementById('deleteModal'))
})

function initErrors() {
    return {
        base_price: '',
        referral_discount: '',
        referral_credit: '',
        link: '',
        discount_type: '',
        amount: '',
        description: ''
    }
}

const checkPrices = () => {
    if (base_price.value <= 0) {
        error_bag.value.base_price = 'The base price must be positive and greater than 0.'
    } else {
        error_bag.value.base_price = ''
    }
    if (referral_discount.value < 0) {
        error_bag.value.referral_discount = 'The referral discount must be positive.'
    } else if (referral_discount.value > 100) {
        error_bag.value.referral_discount = 'The referral discount must be less than 100.'
    } else {
        error_bag.value.referral_discount = ''
    }
    if (referral_credit.value < 0) {
        error_bag.value.referral_credit = 'The referral credit amount must be positive.'
    } else {
        error_bag.value.referral_credit = ''
    }
}

const savePrices = () => {
    loading.value = true
    request.savePrices({
        base_price: base_price.value,
        referral_discount: referral_discount.value,
        referral_credit: referral_credit.value,
    }).then(({ data }) => {
        updatedPrices.value = true
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.data.message) {
                error_price_message.value = response.data.message
            }
        }
    }).finally(() => loading.value = false)
}

const checkLink = () => {
    if (router.getRoutes().find(el => el.path === `/${trimEnd(link.value, '/')}`)
        || link.value.indexOf('admin/') === 0
        || link.value.indexOf('api/') === 0
    ) {
        error_bag.value.link = 'This link is not allowed.'
    } else {
        error_bag.value.link = ''
    }
}

const checkAmount = () => {
    if (amount.value < 0) {
        error_bag.value.amount = 'The amount must be positive.'
    } else if(discount_type.value === 'fixed' && amount.value > base_price.value) {
        error_bag.value.amount = `The amount must be less than base price(${base_price.value}).`
    } else if (discount_type.value === 'percent' && amount.value > 100) {
        error_bag.value.amount = `The amount must be less than 100.`
    } else {
        error_bag.value.amount = ''
    }

}

const addOffer = () => {
    loading.value = true
    request.addOffer({
        link: link.value,
        discount_type: discount_type.value === 'fixed' ? '$' : '%',
        amount: amount.value,
        description: description.value
    }).then(({ data }) => {
        store.dispatch('admin/addItem', data)
        link.value = amount.value = description.value = ''
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.data.message) {
                error_offer_message.value = response.data.message
            }
        }
    }).finally(() => loading.value = false)
}

const getURL = (code) => {
    const origin = window.location.origin
    return `${origin}${root_dir}/${code}`
}

const updateOffer = (offer, type) => {
    request.updateOffer(offer, {
        type: type
    }).then(() => {
        if (type === 'default') {
            const index = offers.value.findIndex(el => el.default)
            if (index >= 0) {
                store.dispatch('admin/updateItemField', {
                    index: index,
                    field: 'default',
                    value: 0,
                })
            }
            store.dispatch('admin/updateItemField', {
                index: offers.value.findIndex(el => el.id === offer),
                field: 'default',
                value: 1,
            })
        } else if (type === 'disable-default') {
            store.dispatch('admin/updateItemField', {
                index: offers.value.findIndex(el => el.id === offer),
                field: 'default',
                value: 0,
            })
        } else if (type === 'pause') {
            store.dispatch('admin/updateItemField', {
                index: offers.value.findIndex(el => el.id === offer),
                field: 'deleted_at',
                value: 1,
            })
        } else if (type === 'active') {
            store.dispatch('admin/updateItemField', {
                index: offers.value.findIndex(el => el.id === offer),
                field: 'deleted_at',
                value: null,
            })
        }
    })
}

const deleteOffer = () => {
    request.deleteOffer(edit.value).then(() => {
        store.dispatch('admin/removeItem', offers.value.findIndex(el => el.id == edit.value))
        deleteModal.hide()
    })
}
</script>
