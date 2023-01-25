<template>
    <div class="p-5">
        <h2 class="fw-bold">Sign in to your FollowOF.com account</h2>
        <p class="mb-4">You don't have an account? <router-link :to="{name: 'signup'}">Sign up</router-link></p>
        <div class="alert alert-danger" v-if="(attempt || {}).retries >= 3">
            You have made too many failed log in attempts. You can try again in {{ delay }} minutes
        </div>
        <div class="mb-3">
            <label for="email" class="form-label">Email *</label>
            <input type="email" id="email" v-model="email" @input="error_bag.email = ''"
                   :class="['form-control', {'is-invalid': error_bag.email}]">
            <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
        </div>
        <div class="mb-3">
            <label for="password" class="form-label">Password *</label>
            <div class="input-group password">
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
        <div class="d-grid mb-3">
            <button class="btn btn-primary btn-rounded" :disabled="!validated" @click="login">Login</button>
        </div>
        <p class="text-center mb-0">
            <a href="#" @click="forgotPassword">Forgot password?</a>
        </p>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'
import followofRequest from '@/service/followof'

const store = useStore()
const router = useRouter()

const loading = ref(false)
const email = ref(''), password = ref(''), attempt = ref({}), delay = ref(0)
const error_bag = ref(initErrors())
const password_type = ref('password')
const validated = computed(() => !loading.value
    && email.value && password.value
    && ((attempt.value || {}).retries || 0) < 3
)

function initErrors() {
    return {
        email: '',
        password: '',
    }
}

onMounted(async () => {
    attempt.value = (await browser.get({attempt: {}})).attempt
    delay.value = getTime((attempt.value || {}).time)
})

const login = () => {
    loading.value = true
    followofRequest.login({
        email: email.value,
        password: password.value
    }).then(async response => {
        const bag = initErrors()
        if (response.access_token) {
            await browser.save({access_token: response.access_token})
            store.dispatch('profile')
            browser.send({signal: 'LoggedIn'})
            router.push({name: 'home'})
            browser.remove('attempt')
        } else if (response.errors) {
            const errors = response.errors
            for (const field in errors) bag[field] = errors[field][0]
            attempt.value.retries = ((attempt.value || {}).retries || 0) + 1
            attempt.value.time = new Date().getTime()
            delay.value = 10
            browser.save({attempt: attempt.value})
        } else {
            bag.email = 'Something went wrong. It may be a network problem.'
        }
        error_bag.value = bag
        loading.value = false
    })
}

const forgotPassword = () => followofRequest.open('/password/forgot')

const getTime = time => {
    if (!time || !Number(time)) {
        attempt.value = {}
        browser.remove('attempt')
    }
    time = Math.ceil((new Date().getTime() - Number(time)) / 60000)
    if (time >= 10) {
        attempt.value = {}
        browser.remove('attempt')
    }
    return 10 - time
}
</script>
