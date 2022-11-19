<template>
    <div id="app">
        <router-view />
    </div>
</template>

<script setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'

import {getStorage} from '@/lib/chrome'

const router = useRouter()

onMounted(async () => (await getStorage({access_token: null})).access_token && router.push({name: 'home'}))
</script>