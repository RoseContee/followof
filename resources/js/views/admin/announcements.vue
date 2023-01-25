<template>
    <h3 class="mb-4">Announcements</h3>
    <div class="my-4">
        <div class="row">
            <div class="col-lg-8">
                <input class="form-control" v-model="add_title" @input="error_bag.add_title = ''">
                <label class="invalid-feedback mt-0">{{ error_bag.add_title }}</label>
                <textarea class="form-control mt-3" rows="10" v-if="further_text"
                          v-model="add_description" @input="error_bag.add_description = ''"></textarea>
                <div class="d-block d-sm-flex justify-content-between">
                    <div class="mt-3">
                        <label class="form-check-label me-3">
                            <input type="checkbox" class="form-check-input" v-model="add_close">
                            Allow Close
                        </label>
                        <a href="javascript:void(0)"
                           class="text-primary text-decoration-none me-3" v-if="!further_text"
                           @click="further_text = true">
                            Add further text
                        </a>
                    </div>
                    <div class="text-end mt-3">
                        <button class="btn btn-primary"
                                :disabled="!validatedAdd" @click="addAnnouncement">Add New</button>
                    </div>
                </div>
                <h5 class="mt-5 mb-3">Past Announcements</h5>
                <div class="mb-3" v-for="(announcement, index) in announcements" :key="index">
                    <h6>
                        <span class="float-end">
                            <span class="text-success me-3" v-if="announcement.default">Active</span>
                            <a href="javascript:void(0)" class="text-primary text-decoration-none"
                               @click="toggleAnnouncement(announcement.id)">
                                {{ announcement.default ? 'Turn off' : 'Turn on' }}
                            </a>
                            <a href="javascript:void(0)" class="text-dark ms-2"
                               data-bs-toggle="modal" data-bs-target="#editModal"
                               @click="edit = announcement.id; edit_title = announcement.title; edit_description = announcement.description; edit_close = !!announcement.allow_close">
                                <font-awesome-icon icon="pencil" />
                            </a>
                            <a href="javascript:void(0)" class="text-danger ms-2"
                               data-bs-toggle="modal" data-bs-target="#deleteModal"
                               @click="edit = announcement.id">
                                <font-awesome-icon icon="trash" />
                            </a>
                        </span>
                        {{ announcement.title }}
                    </h6>
                    <p v-if="announcement.description">{{ announcement.description }}</p>
                </div>
            </div>
        </div>
    </div>

    <div id="editModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Edit Announcement</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <input class="form-control"
                               :class="{'is-invalid': error_bag.edit_title}"
                               v-model="edit_title" @input="error_bag.edit_title = ''" />
                        <label class="invalid-feedback mt-0">{{ error_bag.edit_title }}</label>
                    </div>
                    <div class="mb-3">
                        <textarea class="form-control" rows="10"
                                  :class="{'is-invalid': error_bag.edit_description}"
                                  v-model="edit_description" @input="error_bag.edit_description = ''"></textarea>
                    </div>
                    <label class="form-check-label me-3">
                        <input type="checkbox" class="form-check-input" v-model="edit_close">
                        Allow Close
                    </label>
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-primary"
                            :disabled="!validatedEdit" @click="editAnnouncement">
                        Update
                    </button>
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal"
                            @click="edit = ''; title = ''; description = '';">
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
                    <h4 class="modal-title">Delete Announcement</h4>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    Are you sure to remove?
                </div>
                <div class="modal-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-danger" @click="deleteAnnouncement">Yes</button>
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
const announcements = computed(() => store.getters['admin/data'])
const edit = ref('')
const add_title = ref(''), add_description = ref(''), add_close = ref(false), further_text = ref(false)
const validatedAdd = computed(() => !loading.value && add_title.value)
const edit_title = ref(''), edit_description = ref(''), edit_close = ref(false)
const validatedEdit = computed(() => !loading.value && edit_title.value)
const error_bag = ref(initErrors())
let editModal, deleteModal

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.announcements().then(({ data }) => {
        store.dispatch('admin/setData', data)
    })
})

onMounted(() => {
    const elem = document.getElementById('editModal')
    editModal = new Modal(elem)
    elem.addEventListener('hidden.bs.modal', event => {
        edit_title.value = ''
        edit_description.value = ''
    })

    deleteModal = new Modal(document.getElementById('deleteModal'))
})

function initErrors() {
    return {
        add_title: '',
        edit_title: ''
    }
}

const addAnnouncement = () => {
    loading.value = true;
    request.addAnnouncement({
        add_title: add_title.value,
        description: add_description.value,
        allow_close: add_close.value,
    }).then(({ data }) => {
        store.dispatch('admin/addItem', data)
        add_title.value = ''
        add_description.value = ''
        add_close.value = false
        further_text.value = false
    }).catch(({ response }) => {
        if (response && response.data && response.data.errors) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.vlue = bag
        }
    }).finally(() => loading.value = false)
}

const editAnnouncement = () => {
    loading.value = true;
    request.editAnnouncement(edit.value, {
        edit_title: edit_title.value,
        description: edit_description.value,
        allow_close: edit_close.value
    }).then(({ data }) => {
        store.dispatch('admin/updateItem', {
            index: announcements.value.findIndex(el => el.id == edit.value),
            item: data
        })
        editModal.hide()
    }).catch(({ response }) => {
        if (response && response.data && response.data.errors) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.vlue = bag
        }
    }).finally(() => loading.value = false)
}

const deleteAnnouncement = () => {
    request.deleteAnnouncement(edit.value).then(() => {
        store.dispatch('admin/removeItem', announcements.value.findIndex(el => el.id == edit.value))
        deleteModal.hide()
    })
}

const toggleAnnouncement = id => {
    request.updateAnnouncement(id).then(({ data }) => {
        if (data.default) {
            const index = announcements.value.findIndex(el => el.default)
            if (index >= 0) {
                store.dispatch('admin/updateItemField', {
                    index: index,
                    field: 'default',
                    value: 0,
                })
            }
        }
        store.dispatch('admin/updateItemField', {
            index: announcements.value.findIndex(el => el.id === id),
            field: 'default',
            value: data.default
        })
    })
}
</script>
