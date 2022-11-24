<template>
    <h1 class="fw-bolder">Auto Follow Your Expired Fans to <span class="text-primary">Increase</span>
        Your Active <span class="text-primary">Subs</span> and
        PPV Mass Message <span class="text-primary">Sales</span></h1>
    <ul class="what-can">
        <li>100% Safe and Secure</li>
        <li>Works automatically - Just click a button</li>
        <li><span class="fw-bold">10-20%</span> of people usually subscribe back to you</li>
        <li>You can mass-messages all the people you followed</li>
        <li><span class="fw-bold">Sell PPV / custom content</span> via mass-messages to everyone you followed</li>
    </ul>
    <button class="btn btn-primary" v-if="!loggedIn"
            @click="router.push({name: 'register'})">
        START YOUR FREE TRIAL (no credit card required)
    </button>
    <div class="mt-3">
        <span class="text-warning">
            <font-awesome-icon icon="star" />
            <font-awesome-icon icon="star" />
            <font-awesome-icon icon="star" />
            <font-awesome-icon icon="star" />
            <font-awesome-icon icon="star" />
        </span>
        <span class="ms-3">
            Rated 4.7 starts <span class="text-muted">by over</span> 1000 creators
        </span>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const store = useStore()

const loggedIn = computed(() => !!store.getters['user'])
</script>
