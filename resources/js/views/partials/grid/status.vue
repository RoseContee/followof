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
    const { params } = toRefs(props)
    let value = params.value.value, $class = 'info'
    if (value === 'Followed') $class = 'success'
    else if (value === 'Pending') $class = 'warning'
    return $class
})
</script>
