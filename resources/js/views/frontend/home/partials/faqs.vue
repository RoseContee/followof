<template>
    <div class="container text-center py-5">
        <h2 class="fw-bold">Frequently Ask Questions</h2>
        <p class="text-muted">If you have any other questions,
            please <a href="javascript:void(0)" class="text-muted">contact us</a></p>
        <div class="row mt-4" v-if="faqs.length">
            <div class="col-12 offset-md-2 col-md-8 offset-lg-3 col-lg-6 col-12 text-start">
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
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const faqs = computed(() => store.getters.faqs('home'))
</script>
