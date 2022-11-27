<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <h3 class="mb-5">Reset your password</h3>
            <div class="mb-4">
                <div class="input-group password">
                    <input :type="password_type" id="password" class="form-control"
                           :class="[{'is-invalid': error_bag.password}]"
                           v-model="password" @input="error_bag.password = ''"
                           placeholder="Enter new password">
                    <span class="input-group-text bg-white"
                          @click="password_type = password_type === 'password' ? 'text' : 'password'">
                        <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                        <font-awesome-icon icon="eye-slash" v-else/>
                    </span>
                    <label for="password" class="invalid-feedback mt-0">{{ error_bag.password }}</label>
                </div>
            </div>
            <div class="mb-4">
                <div class="input-group password">
                    <input :type="password_type" id="confirm_password" class="form-control"
                           :class="[{'is-invalid': error_bag.password_confirmation}]"
                           v-model="password_confirmation" @input="error_bag.password_confirmation = ''"
                           placeholder="Confirm new password">
                    <span class="input-group-text bg-white"
                          @click="password_type = password_type === 'password' ? 'text' : 'password'">
                        <font-awesome-icon icon="eye" v-if="password_type === 'password'"/>
                        <font-awesome-icon icon="eye-slash" v-else/>
                    </span>
                    <label for="confirm_password" class="invalid-feedback mt-0">{{ error_bag.password_confirmation }}</label>
                </div>
            </div>
            <div class="d-grid">
                <button class="btn btn-primary btn-rounded"
                        :disabled="!validated" @click="resetPassword">Submit</button>
            </div>
        </div>
    </div>

    <loading-view v-if="loading" />
</template>

<script setup>
import LoadingView from '../../partials/loading'

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/axios/request/user/guest'

const router = useRouter()

const loading = ref()
const password = ref(), password_confirmation = ref()
const error_bag = ref(initErrors())
const password_type = ref('password')

const validated = computed(() => !loading.value && password.value && password_confirmation.value)

function initErrors() {
    return {
        password: '',
        password_confirmation: ''
    }
}

const resetPassword = () => {
    loading.value = true
    request.reset({
        password: password.value,
        password_confirmation: password_confirmation.value
    }).then(response => {
        router.push({name: 'login'})
    }).catch(({ response }) => {
        const bag = initErrors()
        if (response && response.data.errors) {
            const errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
        } else {
            bag.password = 'Something went wrong.'
        }
        error_bag.value = bag
    }).finally(() => loading.value = false)
}
</script>
