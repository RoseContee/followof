<template>
    <div class="container py-4">
        <div class="row">
            <div class="col-12 text-center">
                <h2 class="fw-bold">Ready to make more money?</h2>
                <p class="text-muted">Get started in less than 2 minutes</p>
                <button class="btn free-trial-button"
                        @click="router.push({name: 'register'})">
                    START YOUR FREE TRIAL <span class="fw-normal">(no credit card required)</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
