<template>
    <div class="bg-black bg-opacity-003 py-5">
        <div class="container text-center">
            <h2 class="fw-bold">Frequently Ask Questions</h2>
            <p class="text-muted">If you have any other questions,
                please <router-link :to="{name: 'contact'}" class="text-muted">contact us</router-link></p>
            <div class="row mt-4" v-if="faqs.length">
                <div class="col-12 offset-md-2 col-md-8 offset-lg-3 col-lg-6 col-12 text-start">

                    <faqs-area :faqs="faqs" />

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import FaqsArea from '../../../partials/faqs'

import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const faqs = computed(() => store.getters.faqs('home'))
</script>
