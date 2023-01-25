<template>
    <h3 class="mb-4">Feedback</h3>

    <p>Do you have a question or feature suggestion? Get in touch!</p>

    <div class="alert alert-success alert-dismissible message" v-if="submitted">
        You feedback has been submitted.
        <button type="button" class="btn-close" @click="submitted = false"></button>
    </div>
    <div class="alert alert-danger alert-dismissible message" v-if="error_message">
        {{ error_message }}
        <button type="button" class="btn-close" @click="error_message = ''"></button>
    </div>
    <div v-if="!submitted">
        <div class="form-sticky">
            <textarea class="form-control custom-control" rows="10"
                  v-model="message" @input="checkMessage"></textarea>
            <label class="form-label">{{ message.length }} / 2000</label>
        </div>
        <label class="text-danger small">{{ error_bag.message }}</label>

        <input type="file" id="file" class="d-none" accept="image/*"
               @change="selectFiles"/>
        <div class="d-flex justify-content-between mt-3">
            <button class="btn btn-default"
                    @click="openFileDialog">
                Attach File
            </button>
            <button class="btn btn-primary"
                    :disabled="!validated" @click="submit">
                <font-awesome-icon icon="spinner" spin v-if="loading" />
                <span v-else>Send</span>
            </button>
        </div>
        <p class="fst-italic mt-2 mb-0">{{ selected_file }}</p>
        <label class="text-danger small">{{ error_bag.attach }}</label>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import request from '@/axios/request/user/auth'

const loading = ref(false)
const submitted = ref(false)
const error_message = ref('')
const message = ref(''), selected_file = ref('')
let attach = null
const error_bag = ref(initErrors())

const validated = computed(() => {
    return !loading.value && !submitted.value
        && message.value && message.value.length <= 2000
        && (!attach || attach.size < 10 * 1024 * 1024)
})

function initErrors() {
    return {
        message: '',
        attach: '',
    }
}

const checkMessage = () => {
    if (message.value.length > 2000) error_bag.messgae = 'The message must not be greater than 2000 characters.'
    else error_bag.message = ''
}

const selectFiles = (e) => {
    attach = e.target.files.length ? e.target.files[0] : null
    if (attach) {
        if (attach.size < 10 * 1024 * 1024) {
            selected_file.value = attach.name
            error_bag.value.attach = ''
        } else {
            attach = null
            selected_file.value = ''
            error_bag.value.attach = 'The attach must not be greater than 10MB.'
        }
    } else {
        selected_file.value = ''
        error_bag.value.attach = ''
    }
}

const openFileDialog = () => {
    document.getElementById('file').click()
}

const submit = () => {
    loading.value = true
    const payload = new FormData()
    payload.append('message', message.value)
    if (attach) {
        payload.append('attach', attach)
    }
    request.feedback(payload).then(() => {
        submitted.value = true
        message.value = selected_file.value = ''
        attach = null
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
