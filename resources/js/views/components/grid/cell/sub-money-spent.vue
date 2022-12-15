<template>
    <div>
        <font-awesome-icon icon="circle-info" />
        {{ currencyFormat(params.value) }}
    </div>
</template>

<script setup>
import { currencyFormat } from '@/lib/helpers'
</script>
