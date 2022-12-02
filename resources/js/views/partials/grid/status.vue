<template>
    <span class="info" :class="status">
        {{ params.value }}
    </span>
</template>

<script setup>
import { computed, toRefs } from 'vue'
const props = defineProps({
    params: Object
})

const status = computed(() => {
    let status = 'info'
    const { params } = toRefs(props)
    if (params.value.value === 'Followed') status = 'success'
    else if (params.value.value === 'Pending') status = 'warning'
    return status
})
</script>
