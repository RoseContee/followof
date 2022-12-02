<template>
    <h3 class="mb-4">Tips & FAQ</h3>
    <div class="my-4">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <a href="javascript:void(0)" class="nav-link" :class="{'active': type === 'home'}"
                   @click="changeTab('home')">
                    Index
                </a>
            </li>
            <li class="nav-item">
                <a href="javascript:void(0)" class="nav-link" :class="{'active': type === 'dashboard'}"
                   @click="changeTab('dashboard')">
                    Logged In FAQ
                </a>
            </li>
            <li class="nav-item">
                <a href="javascript:void(0)" class="nav-link" :class="{'active': type === 'tip'}"
                   @click="changeTab('tip')">
                    Tips
                </a>
            </li>
        </ul>
        <div class="row mt-3" v-if="type === 'home'">
            <div class="col-12 d-flex justify-content-between">
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#faqModal"
                        @click="edit = 0">
                    Add New
                </button>
                <button class="btn btn-info" :disabled="loading" @click="saveOrder" v-if="orderChanged">
                    Save Order
                </button>
            </div>
            <div class="col-12 sortable">
                <div class="mt-4" v-for="(faq, index) in selected_faqs" :key="index">
                    <h6>
                        <span class="float-end">
                            <span>{{ faq.order }}</span>
                            <a href="javascript:void(0)" class="text-dark ms-2 move-up"
                               @click="moveUp(faq.id)">
                                <font-awesome-icon icon="angles-up" />
                            </a>
                            <a href="javascript:void(0)" class="text-dark ms-2 move-down"
                               @click="moveDown(faq.id)">
                                <font-awesome-icon icon="angles-down" />
                            </a>
                            <a href="javascript:void(0)" class="text-dark ms-2"
                               data-bs-toggle="modal" data-bs-target="#faqModal"
                               @click="edit = faq.id; question = faq.question; answer = faq.answer;">
                                <font-awesome-icon icon="pencil" />
                            </a>
                            <a href="javascript:void(0)" class="text-danger ms-2"
                               data-bs-toggle="modal" data-bs-target="#deleteModal"
                               @click="edit = faq.id">
                                <font-awesome-icon icon="trash" />
                            </a>
                        </span>
                        {{ faq.question }}
                    </h6>
                    <p>{{ faq.answer }}</p>
                </div>
            </div>
        </div>
        <div class="row mt-3" v-if="type === 'dashboard'">
            <div class="col-12 d-flex justify-content-between">
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#faqModal"
                        @click="edit = 0">
                    Add New
                </button>
                <button class="btn btn-info" :disabled="loading" @click="saveOrder" v-if="orderChanged">
                    Save Order
                </button>
            </div>
            <div class="col-12 sortable">
                <div class="mt-4" v-for="(faq, index) in selected_faqs" :key="index">
                    <h6>
                        <span class="float-end">
                            <span>{{ faq.order }}</span>
                            <a href="javascript:void(0)" class="text-dark ms-2 move-up"
                               @click="moveUp(faq.id)">
                                <font-awesome-icon icon="angles-up" />
                            </a>
                            <a href="javascript:void(0)" class="text-dark ms-2 move-down"
                               @click="moveDown(faq.id)">
                                <font-awesome-icon icon="angles-down" />
                            </a>
                            <a href="javascript:void(0)" class="text-dark ms-2"
                               data-bs-toggle="modal" data-bs-target="#faqModal"
                               @click="edit = faq.id; question = faq.question; answer = faq.answer;">
                                <font-awesome-icon icon="pencil" />
                            </a>
                            <a href="javascript:void(0)" class="text-danger ms-2"
                               data-bs-toggle="modal" data-bs-target="#deleteModal"
                               @click="edit = faq.id">
                                <font-awesome-icon icon="trash" />
                            </a>
                        </span>
                        {{ faq.question }}
                    </h6>
                    <p>{{ faq.answer }}</p>
                </div>
            </div>
        </div>
        <div class="row mt-3" v-if="type === 'tip'">
            <div class="col-12" v-if="!selected_faqs.length">
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#faqModal"
                        @click="edit = 0">
                    Add New
                </button>
            </div>
            <div class="col-12 sortable">
                <div class="mt-4" v-for="(faq, index) in selected_faqs" :key="index">
                    <p>
                        <span class="float-end">
                            <a href="javascript:void(0)" class="text-dark ms-2"
                               data-bs-toggle="modal" data-bs-target="#faqModal"
                               @click="edit = faq.id; description = faq.answer;">
                                <font-awesome-icon icon="pencil" />
                            </a>
                            <a href="javascript:void(0)" class="text-danger ms-2"
                               data-bs-toggle="modal" data-bs-target="#deleteModal"
                               @click="edit = faq.id">
                                <font-awesome-icon icon="trash" />
                            </a>
                        </span>
                        {{ faq.answer }}
                    </p>
                </div>
            </div>
        </div>
    </div>

    <div id="faqModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">{{ edit ? 'Edit' : 'Add' }} {{ type !== 'tip' ? 'FAQ' : 'Tip' }}</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div v-if="type !== 'tip'">
                        <div class="mb-3">
                            <label for="question">Question</label>
                            <input id="question" class="form-control"
                                   :class="{'is-invalid': error_bag.question}"
                                   v-model="question" @input="error_bag.question = ''" />
                            <label for="question" class="invalid-feedback mt-0">{{ error_bag.question }}</label>
                        </div>
                        <div class="mb-3">
                            <label for="answer">Answer</label>
                            <textarea id="answer" class="form-control" rows="10"
                                      :class="{'is-invalid': error_bag.answer}"
                                      v-model="answer" @input="error_bag.answer = ''"></textarea>
                            <label for="answer" class="invalid-feedback mt-0">{{ error_bag.answer }}</label>
                        </div>
                    </div>
                    <div v-else>
                        <div class="mb-3">
                            <label for="description">Description</label>
                            <textarea id="description" class="form-control" rows="10"
                                      :class="{'is-invalid': error_bag.description}"
                                      v-model="description" @input="error_bag.description = ''"></textarea>
                            <label for="description" class="invalid-feedback mt-0">{{ error_bag.description }}</label>
                        </div>
                    </div>
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-primary" :disabled="!validateFAQ" @click="submitFaq">
                        {{ edit ? 'Update' : 'Add' }}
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
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Delete {{ type !== 'tip' ? 'FAQ' : 'Tip' }}</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    Are you sure to remove?
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-danger" @click="deleteFaq">Yes</button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">No</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onBeforeMount, onMounted, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { Modal } from "bootstrap";
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const loading = ref(false)
const faqs = computed(() => store.getters['admin/data'])
const selected_faqs = computed(() => faqs.value.filter(el => el.type === type.value))
const edit = ref('')
const type = ref('home'), order = {home: 1, dashboard: 1, tip: 1}
const orderChanged = ref(false)
const question = ref(''), answer = ref(''), description = ref('')
const validateFAQ = computed(() => {
    return !loading.value
        && ((type.value !== 'tip' && question.value && answer.value)
            || (type.value === 'tip' && description.value)
        )
})
const error_bag = ref(initErrors())
let faqModal, deleteModal

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.faqs().then(({ data }) => {
        store.dispatch('admin/setData', data)
        data.map(el => order[el.type] = el.order + 1)
    })
})

onMounted(() => {
    const elem = document.getElementById('faqModal')
    faqModal = new Modal(elem)
    elem.addEventListener('hidden.bs.modal', event => initFaqForm())

    deleteModal = new Modal(document.getElementById('deleteModal'))
})

function initErrors() {
    return {
        question: '',
        answer: '',
        description: '',
    }
}

function initFaqForm() {
    question.value = ''
    answer.value = ''
    description.value = ''
}

const changeTab = which => {
    type.value = which
    if (orderChanged.value) {
        store.dispatch('admin/sortData', {
            field: 'order',
            order: 'asc',
        })
        orderChanged.value = false
    }
}

const submitFaq = () => {
    loading.value = true;
    (edit.value ?
        (type.value !== 'tip' ?
            request.editFaq(edit.value, {
                question: question.value,
                answer: answer.value
            })
        :
            request.editFaq(edit.value, {
                description: description.value,
            })
        )
    :
        (type.value !== 'tip' ?
            request.addFaq({
                type: type.value,
                question: question.value,
                answer: answer.value,
                order: order[type.value],
            })
        :
            request.addFaq({
                type: type.value,
                description: description.value,
            })
        )
    ).then(({ data }) => {
        if (edit.value) {
            store.dispatch('admin/updateItem', {
                index: faqs.value.findIndex(el => el.id == edit.value),
                item: data
            })
        } else {
            store.dispatch('admin/addItem', data)
            order[type.value]++
        }
        faqModal.hide()
    }).catch(({ response }) => {
        if (response && response.data && response.data.errors) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.vlue = bag
        }
    }).finally(() => loading.value = false)
}

const deleteFaq = () => {
    request.deleteFaq(edit.value).then(() => {
        store.dispatch('admin/removeItem', faqs.value.findIndex(el => el.id == edit.value))
        deleteModal.hide()
    })
}

const moveUp = id => {
    const index = faqs.value.findIndex(el => el.id == id)
    let i
    for (i = index - 1; i >= 0; i--) {
        if (faqs.value[index]['type'] === faqs.value[i]['type']) break
    }
    if (i >= 0) applyMove(i, index)
    orderChanged.value = true
}

const moveDown = id => {
    const index = faqs.value.findIndex(el => el.id == id)
    let i
    for (i = index + 1; i < faqs.value.length; i++) {
        if (faqs.value[index]['type'] === faqs.value[i]['type']) break
    }
    if (i < faqs.value.length) applyMove(i, index)
    orderChanged.value = true
}

const applyMove = (i, index) => {
    store.dispatch('admin/updateItems', [{
        index: i,
        item: faqs.value[index],
    }, {
        index: index,
        item: faqs.value[i]
    }])
}

const saveOrder = () => {
    loading.value = true
    const orders = []
    let i = 1
    faqs.value.filter((el, index) => {
        if (el.type === type.value) {
            orders.push({
                id: el.id,
                order: i++,
            })
        }
    })
    request.saveFaqOrder(orders).then(() => {
        orders.filter(el => {
            store.dispatch('admin/updateItemField', {
                index: faqs.value.findIndex(ell => ell.id == el.id),
                field: 'order',
                value: el.order,
            })
        })
        store.dispatch('admin/sortData', {
            field: 'order',
            order: 'asc',
        })
        orderChanged.value = false
    }).finally(() => loading.value = false)
}
</script>
