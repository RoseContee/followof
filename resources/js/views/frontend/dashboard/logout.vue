<template>
</template>

<script setup>
import { onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import auth from '@/service/auth'

const store = useStore()
const router = useRouter()

onBeforeMount(() => {
    store.dispatch('deleteUser')
    auth.removeUserToken()
    router.push({name: 'login'})
})
</script>
