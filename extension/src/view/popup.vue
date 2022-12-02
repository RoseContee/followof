<template>
    <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'

const router = useRouter()

onMounted(async () => {
    if ((await browser.get({access_token: null})).access_token) {
        router.push({name: 'home'})
    }
})
</script>
