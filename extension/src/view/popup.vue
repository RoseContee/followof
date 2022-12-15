<template>
    <router-view />
</template>

<script setup>
import { onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'

const store = useStore()
const router = useRouter()

onBeforeMount(() => {
    store.dispatch('profile').then(async data => {
        const { web_token } = await browser.get({web_token: null})
        if (!data.email && data.status !== 'NetworkError' && web_token) {
            browser.save({access_token: web_token})
            data = await store.dispatch('profile')
        }
        if (data.status === 'NetworkError') {
            alert('There may be a problem with your network. Check your internet connection.')
            close()
        } else if (!data.email) router.push({name: 'login'})
    })
})
</script>
