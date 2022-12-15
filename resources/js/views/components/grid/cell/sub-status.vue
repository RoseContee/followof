<template>
    <span class="info" :class="$class">
        {{ params.value }}
    </span>
</template>

<script setup>
import { computed } from 'vue'
const { params } = defineProps()

const $class = computed(() => {
    let value = params.value, $class = 'info'
    if (value === 'Followed') $class = 'success'
    else if (value === 'Pending') $class = 'warning'
    return $class
})
</script>
