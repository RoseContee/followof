<template>
</template>

<script setup>
import { onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'
import auth from '@/service/auth'

const router = useRouter()

onBeforeMount(() => {
    auth.removeAdminToken()
    router.push({name: 'admin.login'})
})
</script>
