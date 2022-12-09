<template>
    <span class="info" :class="$class">
        {{ params.value }}
    </span>
</template>

<script setup>
import { computed, toRefs } from 'vue'
const props = defineProps({
    params: Object
})

const $class = computed(() => {
    const { params } = toRefs(props)
    let value = params.value.value, $class = 'info'
    if (value === 'Followed') $class = 'success'
    else if (value === 'Pending') $class = 'warning'
    return $class
})
</script>
