<template>
    <h5 class="text-center mb-4">Login</h5>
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
    <div class="d-grid mb-3">
        <button class="btn btn-primary btn-rounded"
                :disabled="!validated" @click="login">Login</button>
    </div>
    <p class="text-center mb-4">
        <router-link class="text-decoration-none text-dark"
                     :to="{name: 'admin.forgot-password'}">Forgot password?</router-link>
    </p>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/axios/request/admin/guest'

const router = useRouter()

const loading = ref(false)
const email = ref(''), password = ref('')
const error_bag = ref(initErrors())
const password_type = ref('password')

const validated = computed(() => !loading.value && email.value && password.value)

function initErrors() {
    return {
        email: '',
        password: ''
    }
}

const login = () => {
    loading.value = true
    request.login({
        email: email.value,
        password: password.value,
    }).then(response => {
        router.push({name: 'admin.dashboard'})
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
