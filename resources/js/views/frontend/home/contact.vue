<template>
    <div class="row">
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <h3 class="mb-5">Contact</h3>
            <p>Do you have a question or feature suggestions? Get in touch!</p>
            <div class="alert alert-success alert-dismissible message" v-if="submitted">
                Thank you for contacting us. We will reply to your email soon.
                <button type="button" class="btn-close" @click="submitted = false"></button>
            </div>
            <div class="alert alert-danger alert-dismissible message" v-if="error_message">
                {{ error_message }}
                <button type="button" class="btn-close" @click="error_message = ''"></button>
            </div>
            <div class="mb-4">
                <label for="email" class="mb-1">Email</label>
                <input type="email" id="email" class="form-control custom-control"
                       :class="[{'is-invalid': error_bag.email}]"
                       v-model="email" @input="error_bag.email = ''"
                       placeholder="Enter email">
                <label for="email" class="invalid-feedback mt-0">{{ error_bag.email }}</label>
            </div>
        </div>
        <div class="col-12">
            <div class="mb-4">
                <label for="message" class="mb-1">Message</label>
                <div class="form-sticky">
                    <textarea id="message" class="form-control custom-control" rows="12"
                              :class="[{'is-invalid': error_bag.message}]"
                              v-model="message" @input="validateMessage"
                              placeholder="Enter message..."></textarea>
                    <label for="message" class="form-label">{{ message.length }} / 2000</label>
                </div>
                <label for="message" class="invalid-feedback mt-0">{{ error_bag.message }}</label>
            </div>
        </div>
        <div class="offset-md-2 col-md-8 offset-lg-0 col-lg-8">
            <div class="d-grid mb-3">
                <button class="btn btn-primary btn-rounded"
                        :disabled="!validated" @click="submit">
                    <font-awesome-icon icon="spinner" spin v-if="loading" />
                    <span v-else>Send</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import request from '@/axios/request/home'

const store = useStore()
const router = useRouter()

const loading = ref(false)
const submitted = ref(false)
const error_message = ref('')
const email = ref(''), message = ref('')
const error_bag = ref(initErrors())

const validated = computed(() => {
    return !loading.value && !submitted.value
        && email.value && message.value && message.value.length <= 2000
})

watchEffect(() => {
    email.value = (store.getters.user || {}).email
})

function initErrors() {
    return {
        email: '',
        message: ''
    }
}

const validateMessage = () => {
    if (message.value.length > 2000) error_bag.messgae = 'The message must not be greater than 2000 characters.'
    else error_bag.message = ''
}

const submit = () => {
    loading.value = true
    request.contact({
        email: email.value,
        message: message.value
    }).then(response => {
        submitted.value = true
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.data.message) {
                error_message.value = response.data.message
            }
        }
    }).finally(() => loading.value = false)
}
</script>
