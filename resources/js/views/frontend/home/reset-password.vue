<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <div class="alert alert-danger" v-if="expired">
                This link has already expired.
            </div>
            <div v-else>
                <h3 class="mb-5">Reset your password</h3>
                <div class="alert alert-success" v-if="success">
                    Your password has been reset.
                    <router-link :to="{name: 'login'}">Login</router-link>
                </div>
                <div v-else>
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
                                :disabled="!validated" @click="resetPassword">
                            <font-awesome-icon icon="spinner" spin v-if="loading" />
                            <span v-else>Submit</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import request from '@/axios/request/user/guest'

const router = useRouter(), route = useRoute()

const loading = ref(false)
const success = ref(false), expired = ref(false)
const password = ref(''), password_confirmation = ref('')
const error_bag = ref(initErrors())
const password_type = ref('password')
const validated = computed(() => !loading.value
    && password.value && password_confirmation.value
    && password.value === password_confirmation.value
)

function initErrors() {
    return {
        password: '',
        password_confirmation: ''
    }
}

onBeforeMount(() => {
    request.resetToken(route.query.token).then(() => {
    }).catch(() => {
        expired.value = true
    })
})

const resetPassword = () => {
    loading.value = true
    request.reset({
        password: password.value,
        password_confirmation: password_confirmation.value,
        token: route.query.token,
    }).then(response => {
        success.value = true
    }).catch(({ response }) => {
        const bag = initErrors()
        if (response && response.data && response.data.errors) {
            const errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
        } else {
            bag.password = 'Something went wrong.'
        }
        error_bag.value = bag
    }).finally(() => loading.value = false)
}
</script>
