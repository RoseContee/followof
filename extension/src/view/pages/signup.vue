<template>
    <div class="p-5">
        <h2 class="fw-bold">Sign up to your FollowOF.com account</h2>
        <p class="mb-4">Already have an account? <router-link :to="{name: 'login'}">Sign in</router-link></p>
        <div class="mb-3">
            <label for="email" class="form-label">Email *</label>
            <input type="email" id="email" v-model="email" @input="error_bag.email = ''"
                   :class="['form-control', {'is-invalid': error_bag.email}]">
            <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
        </div>
        <div class="mb-3">
            <label for="password" class="form-label">Password *</label>
            <div :class="['input-group password', {'is-invalid': error_bag.password}]">
                <input :type="password_type" id="password" v-model="password" @input="error_bag.password = ''"
                       :class="['form-control', {'is-invalid': error_bag.password}]">
                <span class="input-group-text bg-white"
                      @click="password_type = password_type === 'password' ? 'text' : 'password'">
                    <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                    <font-awesome-icon icon="eye-slash" v-else/>
                </span>
                <label for="password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
            </div>
        </div>
        <div class="d-grid">
            <button class="btn btn-primary btn-rounded" :disabled="!validated" @click="register">
                Sign up
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'
import followofRequest from '@/service/followof'

const store = useStore()
const router = useRouter()

const loading = ref(false)
const email = ref(''),  password = ref('')
const error_bag = ref(initErrors())
const password_type = ref('password')
const validated = computed(() => !loading.value && email.value && password.value)

function initErrors() {
    return {
        email: '',
        password: '',
    }
}

const register = () => {
    loading.value = true
    followofRequest.register({
        email: email.value,
        password: password.value
    }).then(async response => {
        const bag = initErrors()
        if (response.access_token) {
            await browser.save({access_token: response.access_token})
            store.dispatch('profile')
            browser.send({signal: 'LoggedIn'})
            router.push({name: 'home'})
        } else if (response.errors) {
            const errors = response.errors
            for (const field in errors) bag[field] = errors[field][0]
        } else {
            bag.email = 'Something went wrong. It may be a network problem.'
        }
        error_bag.value = bag
        loading.value = false
    })
}
</script>
