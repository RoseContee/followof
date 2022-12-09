<template>
    <h3 class="mb-4">Tips</h3>
    <div class="alert alert-success" v-if="!subscribed">
        <p class="fw-bold">Tips are only available to upgraded members</p>
        <div>
            <p class="mb-1" v-if="offer" v-html="offer.description"></p>
            👉 <router-link :to="{name: 'upgrade'}">Upgrade Now</router-link>
        </div>
    </div>

    <faqs-area :type="'tip'" :faqs="tips" v-else/>

    <h3 class="mt-5 mb-4">F&Q</h3>

    <faqs-area :faqs="faqs" />

</template>

<script setup>
import FaqsArea from '../../partials/faqs'

import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const subscribed = computed(() => store.getters.subscribed)
const offer = computed(() => store.getters.applied_offer)
const faqs = computed(() => store.getters.faqs('dashboard'))
const tips = computed(() => store.getters.faqs('tip'))
</script>
