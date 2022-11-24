<template>
    <h3 class="mb-4">Settings</h3>

    <div class="row">
        <div class="col-sm-8 col-md-7 col-lg-6 col-xl-5">
            <h5>Account</h5>
            <div v-if="!me || !me.subscription">
                <p>Free Account, limited to 25 follows.</p>
                <button class="btn btn-primary">
                    UPGRADE TO UNLIMITED
                </button>
            </div>
            <div v-else>
                <p>
                    {{ me.subscription.name }}<span v-if="me.subscription.follow_limit">, limited to {{ me.subscription.follow_limit }} follows</span>
                </p>
                <p>Your membership will be expired at {{ getUTCDate(me.subscription.expired_at) }}</p>
            </div>

            <hr>

            <h5>Account Information</h5>
            <div class="mb-3">
                <input id="username" class="form-control" v-if="me && me.username"
                       :class="{'is-invalid': error_bag.username}"
                       v-model="username" @input="error_bag.username = ''"
                       placeholder="Username"/>
                <label for="username" class="invalid-feedback mt-0">{{ error_bag.username }}</label>
            </div>
            <div class="mb-3">
                <input type="email" id="email" class="form-control"
                       :class="{'is-invalid': error_bag.email}"
                       v-model="email" @input="error_bag.email = ''"
                       placeholder="Email">
                <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
            </div>
            <button class="btn btn-default"
                    :disabled="!validateAccount" @click="updateAccount">
                Save details
            </button>

            <hr>

            <h5>Change Password</h5>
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
                    :disabled="!validatePassword" @click="updatePassword">
                Update password
            </button>

            <hr>

            <div class="d-flex justify-content-between">
                <button class="btn btn-default" @click="router.push({name: 'logout'})">Logout</button>
                <button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal">Delete Account</button>
            </div>
        </div>
    </div>

    <div id="deleteModal" class="modal fade">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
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
</template>

<script setup>
import { ref, computed, watchEffect, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { Modal } from 'bootstrap'
import { getUTCDate } from '@/lib/utils'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const username = ref(''), email = ref('')
const old_password = ref(''), password = ref(''), password_confirmation = ref('')
const error_bag = ref(initErrors())

const me = computed(() => store.getters.user)
const validateAccount = computed(() => {
    return (!me.value || !me.value.username || (username.value && username.value !== me.value.username))
        && email.value && email.value !== me.value.email
})
const validatePassword = computed(() => {
    return old_password.value && password.value && password.value === password_confirmation.value
})

watchEffect(() => {
    if (me.value) {
        email.value = me.value.email
        username.value = me.value.username
    }
})

let deleteModal
onMounted(() => {
    deleteModal = new Modal(document.getElementById('deleteModal'))
})

function initErrors() {
    return {
        username: '',
        email: '',
        old_password: '',
        password: '',
        password_confirmation: '',
    }
}

const updateAccount = () => {
    const payload = {
        username: username.value,
        email: email.value
    }
    request.updateAccount(payload).catch(({ response }) => {
        if (response && response.data) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    })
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
    const payload = {
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value
    }
    request.updatePassword(payload).catch(({ response }) => {
        if (response && response.data) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    })
}

const closeAccount = () => {
    request.closeAccount().finally(() => deleteModal.hide())
}
</script>
