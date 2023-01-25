<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <h3 class="mb-5">Login to your FollowOF Account</h3>
            <div class="mb-4">
                <input type="email" id="email" class="form-control"
                       :class="[{'is-invalid': error_bag.email}]"
                       v-model="email" @input="error_bag.email = ''"
                       placeholder="Email">
                <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
            </div>
            <div class="mb-4">
                <div class="input-group password">
                    <input :type="password_type" id="password" class="form-control"
                           :class="[{'is-invalid': error_bag.password}]"
                           v-model="password" @input="error_bag.password = ''"
                           placeholder="Password">
                    <span class="input-group-text bg-white"
                          @click="password_type = password_type === 'password' ? 'text' : 'password'">
                        <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                        <font-awesome-icon icon="eye-slash" v-else/>
                    </span>
                    <label for="password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
                </div>
            </div>
            <div class="mb-3" v-if="attempt >= 3">
                <vue-recaptcha
                    theme="light"
                    size="normal"
                    :tabindex="0"
                    @widgetId="recaptchaWidget = $event"
                    @verify="callbackVerify($event)"
                    @expired="callbackExpired()"
                    @fail="callbackFail()"
                />
                <div class="small text-danger">{{ error_bag.grecaptcha }}</div>
            </div>
            <div class="d-grid mb-3">
                <button class="btn btn-primary btn-rounded"
                        :disabled="!validated" @click="login">
                    <font-awesome-icon icon="spinner" spin v-if="loading" />
                    <span v-else>Login</span>
                </button>
            </div>
            <p class="text-center mb-4">
                <router-link class="text-decoration-none text-dark"
                             :to="{name: 'forgot-password'}">Forgot password?</router-link>
            </p>
            <p class="text-center">
                Don't have an account?
                <router-link class="text-dark fw-bold"
                             :to="{name: 'register'}">Create One</router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { VueRecaptcha, useRecaptcha } from 'vue3-recaptcha-v2'
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { useCookies } from 'vue3-cookies'
import request from '@/axios/request/user/guest'

const { cookies } = useCookies()
const { resetRecaptcha } = useRecaptcha()
const recaptchaWidget = ref(null)

const callbackVerify = response => {
    grecaptcha.value = response
}
const callbackExpired = () => {
    console.log('expired!')
}
const callbackFail = () => {
    console.log('fail')
}
const actionReset = () => {
    resetRecaptcha(recaptchaWidget.value)
}

const store = useStore()
const router = useRouter()

const loading = ref(false)
const attempt = ref(0)
const email = ref(''), password = ref(''), grecaptcha = ref(null)
const password_type = ref('password')
const validated = computed(() => !loading.value
    && email.value && password.value
    && (attempt.value < 3 || grecaptcha.value)
)
const error_bag = ref(initErrors())

function initErrors() {
    return {
        email: '',
        password: '',
        grecaptcha: '',
    }
}

onMounted(() => {
    attempt.value = parseInt(cookies.get('attempt')) || 0
})

const login = () => {
    loading.value = true
    request.login({
        email: email.value,
        password: password.value,
        grecaptcha: grecaptcha.value,
    }).then(response => {
        store.dispatch('fetchUser')
        router.push({name: 'dashboard'})
        cookies.set('attempt', '0')
    }).catch(({ response }) => {
        const bag = initErrors()
        if (response && response.data && response.data.errors) {
            const errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            attempt.value++
            cookies.set('attempt', attempt.value)
            if (attempt.value >= 3) {
                actionReset()
                grecaptcha.value = null
            }
        } else {
            bag.email = 'Something went wrong.'
        }
        error_bag.value = bag
    }).finally(() => loading.value = false)
}
</script>
