<template>
    <div class="faq-item" v-for="(faq, index) in faqs">
        <h6 class="mb-0 collapsed" data-bs-toggle="collapse" :data-bs-target="`#${type}-${index}`">
            {{ faq.question }}
            <span class="arrow-down text-muted">
                <font-awesome-icon icon="angle-down" />
            </span>
        </h6>
        <div :id="`${type}-${index}`" class="mt-3 white-space-pre-line collapse">
            {{ faq.answer }}
        </div>
    </div>
</template>

<script setup>
import { computed, toRef } from 'vue'
const props = defineProps({
    type: String,
    faqs: Array
})

const type = computed(() => toRef(props, 'type').value || 'faq')
</script>
