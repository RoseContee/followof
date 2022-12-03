<template>
    <span class="badge" :class="status">
        {{ params.value }}
    </span>
</template>

<script setup>
import { computed, toRefs } from 'vue'
const props = defineProps({
    params: Object
})

const status = computed(() => {
    const { params } = toRefs(props)
    let value = params.value.value, $class
    if (value === 'pending') $class = 'bg-warning'
    else if (['verified', 'in-progress'].includes(value)) $class = 'bg-info'
    else if (value === 'completed') $class = 'bg-success'
    else $class = 'bg-danger'
    return $class
})
</script>
