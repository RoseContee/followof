<template>
    <router-view />
</template>

<script setup>
import { onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
import { trimStart } from 'lodash'
import request from '@/axios/request/home'

const store = useStore()
const route = useRoute(), router = useRouter()

onBeforeMount(async () => {
    store.dispatch('getCountry')
    store.dispatch('fetchSettings')
    store.dispatch('fetchUser')
    let referral = '', pathFrom = (route.redirectedFrom || {}).path
    if (pathFrom && !router.getRoutes().find(el => el.path === pathFrom)) {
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
})
</script>
