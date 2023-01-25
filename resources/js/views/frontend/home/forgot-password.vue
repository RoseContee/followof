<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <div v-if="!sent">
                <h3 class="mb-4">Reset your password</h3>
                <p>Enter your email address so we can reset your password.</p>
                <div class="mb-4">
                    <input type="email" id="email" class="form-control"
                           :class="[{'is-invalid': error_bag.email}]"
                           v-model="email" @input="error_bag.email = ''"
                           placeholder="Email">
                    <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
                </div>
                <div class="d-grid mb-3">
                    <button class="btn btn-primary btn-rounded"
                            :disabled="!validated" @click="sendRequest">
                        <font-awesome-icon icon="spinner" spin v-if="loading" />
                        <span v-else>Next</span>
                    </button>
                </div>
                <p class="text-center">
                    <router-link class="text-decoration-none text-dark"
                                 :to="{name: 'login'}">Back to Login</router-link>
                </p>
            </div>
            <div v-else>
                <h3 class="mb-4">Password sent</h3>
                <p>An email has been sent to <b>{{ email }}</b>.
                    If this email address is registered to <b>followof.com</b>,
                    you'll receive instructions on how to set a new password.</p>
                <p class="text-end">
                    <a href="javascript:void(0)" class="text-primary"
                       @click="sent = false">Didn't get an email?</a>
                </p>
                <div class="d-grid mb-3">
                    <button class="btn btn-primary btn-rounded"
                            @click="router.push({name: 'login'})">Enter new password</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/axios/request/user/guest'

const router = useRouter()

const loading = ref(false)
const email = ref('')
const error_bag = ref(initErrors())
const sent = ref(false)
const validated = computed(() => !loading.value && email.value)

function initErrors() {
    return {
        email: ''
    }
}

const sendRequest = () => {
    loading.value = true
    request.forgot({
        email: email.value
    }).then(response => {
        sent.value = true
    }).catch(({ response }) => {
        const bag = initErrors()
        if (response && response.data && response.data.errors) {
            const errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
        } else {
            bag.email = 'Something went wrong.'
        }
        error_bag.value = bag
    }).finally(() => loading.value = false)
}
</script>
