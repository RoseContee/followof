<template>
    <div class="container pt-4 pb-5">
        <div class="row align-items-center mt-5">
            <div class="col-lg-8">
                <div class="row">
                    <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
                        <h3 class="mb-5">Create an account 👋</h3>
                        <div class="mb-4">
                            <input type="email" id="email" class="form-control"
                                   :class="[{'is-invalid': email_error}]"
                                   v-model="email" @input="email_error = ''"
                                   placeholder="Email">
                            <label for="email" class="invalid-feedback mt-0">{{ email_error }}</label>
                        </div>
                        <div class="mb-4">
                            <div class="input-group password">
                                <input :type="password_type" id="password" class="form-control"
                                       :class="[{'is-invalid': password_error}]"
                                       v-model="password" @input="inputPassword"
                                       placeholder="Password">
                                <span class="input-group-text bg-white"
                                      @click="password_type = password_type === 'password' ? 'text' : 'password'">
                                    <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                                    <font-awesome-icon icon="eye-slash" v-else/>
                                </span>
                                <label for="password" class="invalid-feedback mt-0">{{ password_error }}</label>
                            </div>
                        </div>
                        <p class="mb-4">
                            By creating an account you are agreeing to
                            our <a href="javascript:void(0)" class="text-dark">Terms and Conditions</a>.
                        </p>
                        <div class="d-grid mb-4">
                            <button class="btn btn-primary btn-rounded" :disabled="!validated" @click="register">Sign up</button>
                        </div>
                        <hr>
                        <p class="text-center">
                            Already have an account?
                            <router-link class="text-dark fw-bold" :to="{name: 'login'}">Login</router-link>
                        </p>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 text-center mt-5 mt-lg-0">
                <intro-video/>
            </div>
        </div>
    </div>
</template>

<script setup>
import IntroVideo from './partials/intro-video'

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const loading = ref(false)
const email = ref(''), email_error = ref('')
const password = ref(''), password_error = ref('')
const password_type = ref('password')

const validated = computed(() => !loading.value && email.value && password.value)

const inputPassword = () => {
    if (password.value.length < 6) password_error.value = 'The password must be at least 6 characters.'
    else password_error.value = ''
}

const register = () => {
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
                if (field === 'email') email_error.value = errors[field][0]
                else if (field === 'password') password_error.value = errors[field][0]
            }
        } else {
            email_error.value = 'Something went wrong.'
        }
        loading.value = false
    })
}
</script>
