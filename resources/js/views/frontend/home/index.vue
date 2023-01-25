<template>
    <h1 class="fw-strong">Auto Follow Your Expired Fans to <span class="text-primary">Increase</span>
        Your Active <span class="text-primary">Subs</span> and
        PPV Mass Message <span class="text-primary">Sales</span></h1>
    <ul class="what-can">
        <li>Works automatically - Just click a button</li>
        <li><b>10-20%</b> of people usually subscribe back to you</li>
        <li><b>Sell PPV / custom content</b> via mass-messages to everyone you followed</li>
        <li>100% Safe - Works from your own browser, you don't need to give us your OF password</li>
        <li class="custom-list">🚀 Bonus - Tips on how to <b>maximize</b> your OF income</li>
        <li class="custom-list">⏰ Bonus - Timewaster inbox helper</li>
    </ul>
    <button class="btn free-trial-button" v-if="!loggedIn"
            @click="router.push({name: 'register'})">
        START YOUR FREE TRIAL <span class="fw-normal">(no credit card required)</span>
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
            Rated 4.8 <span class="text-muted">by over</span> 500 creators
        </span>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const store = useStore()

const loggedIn = computed(() => !!store.getters.user)
</script>
