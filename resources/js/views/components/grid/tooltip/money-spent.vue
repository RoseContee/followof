<template>
    <ul class="ag-tooltip">
        <li class="d-flex justify-content-between">
            <span class="earning-type">Subscriptions</span>
            <span>{{ currencyFormat(params.data.subscribesSumm) }}</span>
        </li>
        <li class="d-flex justify-content-between">
            <span class="earning-type">Posts</span>
            <span>{{ currencyFormat(params.data.postsSumm) }}</span>
        </li>
        <li class="d-flex justify-content-between">
            <span class="earning-type">Messages</span>
            <span>{{ currencyFormat(params.data.messagesSumm) }}</span>
        </li>
        <li class="d-flex justify-content-between">
            <span class="earning-type">Streams</span>
            <span>{{ currencyFormat(params.data.streamsSumm) }}</span>
        </li>
        <li class="d-flex justify-content-between">
            <span class="earning-type">Tips</span>
            <span>{{ currencyFormat(params.data.tipsSumm) }}</span>
        </li>
        <li class="d-flex justify-content-between fw-bold">
            <span class="earning-type">Total</span>
            <span>{{ currencyFormat(params.value) }}</span>
        </li>
    </ul>
</template>

<script setup>
import { currencyFormat } from '@/lib/helpers'
</script>
