<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <h3 class="mb-5">Create an account 👋</h3>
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
                           v-model="password" @input="inputPassword"
                           placeholder="Password">
                    <span class="input-group-text bg-white"
                          @click="password_type = password_type === 'password' ? 'text' : 'password'">
                        <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                        <font-awesome-icon icon="eye-slash" v-else/>
                    </span>
                    <label for="password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
                </div>
            </div>
            <p class="mb-4">
                By creating an account you are agreeing to
                our <a href="javascript:void(0)" class="text-dark">Terms and Conditions</a>.
            </p>
            <div class="d-grid mb-4">
                <button class="btn btn-primary btn-rounded" :disabled="!validated" @click="register">
                    <font-awesome-icon icon="spinner" spin v-if="loading" />
                    <span v-else>Sign up</span>
                </button>
            </div>
            <hr>
            <p class="text-center">
                Already have an account?
                <router-link class="text-dark fw-bold" :to="{name: 'login'}">Login</router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter, useRoute } from 'vue-router'
import request from '@/axios/request/user/guest'

const store = useStore()
const router = useRouter(), route = useRoute()

const loading = ref(false)
const email = ref(''), password = ref('')
const error_bag = ref(initErrors())
const password_type = ref('password')
const validated = computed(() => !loading.value && email.value && password.value)

onMounted(() => {
    document.body.scrollIntoView()
})

function initErrors() {
    return {
        email: '',
        password: ''
    }
}

const inputPassword = () => {
    if (password.value.length < 6) error_bag.value.password = 'The password must be at least 6 characters.'
    else error_bag.value.password = ''
}

const register = () => {
    loading.value = true
    request.register({
        email: email.value,
        password: password.value,
        offer: (store.getters.offer || {}).referral_id,
        country: (store.getters.geo || {}).country,
    }, route.query).then(response => {
        store.dispatch('fetchUser')
        router.push({name: 'dashboard'})
    }).catch(({ response }) => {
        const bag = initErrors()
        if (response && response.data && response.data.errors) {
            const errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
        } else {
            bag.email = 'Something went wrong.'
        }
        error_bag.value = bag
    }).finally(() => loading.vlaue = false)
}
</script>
