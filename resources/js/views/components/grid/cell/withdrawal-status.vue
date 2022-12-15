<template>
    <span class="badge" :class="status">
        {{ params.value }}
    </span>
</template>

<script setup>
import { computed } from 'vue'
const { params } = defineProps()

const status = computed(() => {
    let value = params.value, $class
    if (value === 'pending') $class = 'bg-warning'
    else if (['verified', 'in-progress'].includes(value)) $class = 'bg-info'
    else if (value === 'completed') $class = 'bg-success'
    else $class = 'bg-danger'
    return $class
})
</script>
