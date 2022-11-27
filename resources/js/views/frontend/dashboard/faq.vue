<template>
    <h3 class="mb-4">Tips</h3>
    <div class="alert alert-success">
        <p>FollowOF.com was built by onlyfans users for onlyfans users.
            We share all the tips we use on our own accounts that we have learnt
            from experimenting and speaking to many creators on how to maximise
            income using this tool.</p>
        <p><b>Tips are only available to upgraded members</b></p>
        <div v-if="!subscription">
            <p class="mb-1" v-if="offer">{{ offer }}</p>
            👉 <router-link :to="{name: 'upgrade'}">Upgrade Now</router-link>
        </div>
    </div>
    <h3 class="mt-5 mb-4">F&Q</h3>
    <div class="faq-item border-top" v-for="(faq, index) in faqs">
        <h6 class="mb-0 collapsed" data-bs-toggle="collapse" :data-bs-target="`#faq-${index}`">
            {{ faq.question }}
            <span class="arrow-down text-muted">
                <font-awesome-icon icon="angle-down" />
            </span>
        </h6>
        <div :id="`faq-${index}`" class="mt-3 collapse">
            {{ faq.answer }}
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const subscription = computed(() => (store.getters.user || {}).subscription)
const offer = computed(() => {
    return (store.getters.offer || {}).message
        || (store.getters.user || {}).offer
        || store.getters.setting('offer')
})
const faqs = computed(() => store.getters.faqs)
</script>
