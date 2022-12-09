<template>
    <div :class="{'text-truncate': !expand}" @click="expand = !expand">
        {{ params.value }}
    </div>
</template>

<script setup>
import { ref } from 'vue'

const expand = ref(false)
</script>
