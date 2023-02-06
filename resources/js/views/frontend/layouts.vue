<template>
    <router-view />
</template>

<script setup>
import { watchEffect, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
import { trimStart } from 'lodash'
import authService from '@/service/auth'
import request from '@/axios/request/home'

const store = useStore()
const route = useRoute(), router = useRouter()

watchEffect(() => {
    if (store.getters.has_pending_payment) {
        router.push({name: 'complete-payment'})
    }
})

onBeforeMount(async () => {
    store.dispatch('getCountry')
    store.dispatch('fetchSettings')
    store.dispatch('fetchUser')
    let referral = '', pathFrom = (route.redirectedFrom || {}).path,
        firstLanding = !router.getRoutes().find(el => el.path === pathFrom)
    if (pathFrom && firstLanding) {
        referral = route.redirectedFrom.fullPath
    } else if (route.query.r) {
        referral = route.query.r
    }
    request.track({
        track: 'offer',
        r    : trimStart(referral, '/')
    }).then(({ data }) => {
        store.commit('SET_OFFER', data.offer)
    })
    if (route.name === 'index' && firstLanding && authService.userToken()) router.push({name: 'dashboard'})
})
</script>
