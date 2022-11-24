<template>
    <h3 class="mb-4">Feedback</h3>

    <p>Do you have a question or feature suggestion? Get in touch!</p>

    <div class="alert alert-success alert-dismissible" v-if="submitted">
        You feedback has been submitted.
        <button type="button" class="btn-close" data-bs-dismiss="alert"
                @click="submitted = false"></button>
    </div>
    <textarea class="form-control custom-control" rows="10"
              v-model="message"></textarea>
    <label class="text-danger small">{{ error_bag.message }}</label>

    <input type="file" id="file" class="d-none"
           @change="selectFiles"/>
    <div class="d-flex justify-content-between mt-3">
        <button class="btn btn-default"
                @click="openFileDialog">
            Attach File
        </button>
        <button class="btn btn-primary"
                :disabled="!validated" @click="submit">
            Send
        </button>
    </div>
    <p class="fst-italic mt-2 mb-0">{{ selected_file }}</p>
    <label class="text-danger small">{{ error_bag.attach }}</label>

    <loading-view v-if="loading" />
</template>

<script setup>
import LoadingView from '../../partials/loading'

import { ref, computed } from 'vue'
import request from '@/axios/request/user/auth'

const loading = ref(false)
const message = ref(''), selected_file = ref('')
const submitted = ref(false)
let attach = null
const error_bag = ref(initErrors())

const validated = computed(() => !!message.value)

function initErrors() {
    return {
        message: '',
        attach: '',
    }
}

const selectFiles = (e) => {
    attach = e.target.files.length ? e.target.files[0] : null
    if (attach) {
        selected_file.value = attach.name
    } else {
        selected_file.value = ''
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
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    }).finally(() => loading.value = false)
}
</script>
