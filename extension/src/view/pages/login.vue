<template>
    <div class="p-5">
        <spinner v-if="loading" />

        <h2 class="fw-bold">Sign in</h2>
        <p class="mb-4">You don't have an account? <router-link :to="{name: 'signup'}">Sign up</router-link></p>
        <div class="mb-3">
            <label for="email" class="form-label">Email *</label>
            <input type="email" id="email" v-model="email" @input="email_error = ''"
                   :class="['form-control', {'is-invalid': email_error}]">
            <label for="email" class="invalid-feedback mt-0">{{ email_error }}</label>
        </div>
        <div class="mb-3">
            <label for="password" class="form-label">Password *</label>
            <div class="input-group password">
                <input :type="password_type" id="password" v-model="password" @input="password_error = ''"
                       :class="['form-control', {'is-invalid': password_error}]">
                <span class="input-group-text bg-white"
                      @click="password_type = password_type == 'password' ? 'text' : 'password'">
                    <font-awesome-icon icon="eye" v-if="password_type == 'password'"/>
                    <font-awesome-icon icon="eye-slash" v-else/>
                </span>
                <label for="password" class="invalid-feedback mt-0">{{ password_error }}</label>
            </div>
        </div>
        <p class="text-center">
            <a href="#" @click="forgotPassword">Forgot password?</a>
        </p>
        <div class="d-grid">
            <button class="btn btn-primary btn-rounded" :disabled="!validated" @click="login">Login</button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import { saveStorage } from '@/lib/chrome'
import { openFollowOF, followofLogin } from '@/lib/followof'

const router = useRouter()

let loading = ref(false)
let email = ref(''), email_error = ref('')
let password = ref(''), password_error = ref('')
let password_type = ref('password')

const validated = computed(() => !loading.value && email.value && password.value)

const login = () => {
    loading.value = true
    followofLogin({
        email: email.value,
        password: password.value
    }).then(async res => {
        if (res.token) {
            await saveStorage({access_token: res.token})
            router.push({name: 'home'})
        } else if (res.errors) {
            const errors = res.errors
            for (const field in errors) {
                if (field == 'email') email_error.value = errors[field][0]
                else if (field == 'password') password_error.value = errors[field][0]
            }
        } else {
            email_error.value = 'Something went wrong.'
        }
        loading.value = false
    })
}

const forgotPassword = () => openFollowOF(`forgot-password`)
</script>