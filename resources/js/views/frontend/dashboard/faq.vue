<template>
    <h3 class="mb-4">Tips</h3>
    <div class="alert alert-success">
        <div v-if="tips.length">
            <p>{{ tips[0]['answer'] }}</p>
            <p><b>Tips are only available to upgraded members</b></p>
        </div>
        <div v-if="!subscribed">
            <p class="mb-1" v-if="offer" v-html="offer.description"></p>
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

const subscribed = computed(() => store.getters.subscribed)
const offer = computed(() => store.getters.applied_offer)
const faqs = computed(() => store.getters.faqs('dashboard'))
const tips = computed(() => store.getters.faqs('tip'))
</script>
