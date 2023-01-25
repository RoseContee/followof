<template>
    <header-menu />

    <div class="container pt-4 pb-5">
        <div class="row align-items-center">
            <div class="col-lg-8">

                <router-view />

            </div>
            <div class="col-lg-4 text-center mt-5 mt-lg-0">
                <video :src="asset('/images/video/intro.mov')" class="intro-video" controls autoplay muted/>
            </div>
        </div>
    </div>

    <time-waster v-if="route.name === 'index'" />

    <creators-area v-if="route.name === 'index'" />

    <faqs-area v-if="route.name === 'index'" />

    <footer-area v-if="!loggedIn && route.name === 'index'" />
</template>

<script setup>
import HeaderMenu from './header'
import TimeWaster from './timewaster'
import CreatorsArea from './creators'
import FaqsArea from './faqs'
import FooterArea from './footer'

import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
import { asset } from '@/lib/helpers'

const store = useStore()
const route = useRoute()

const loggedIn = computed(() => !!store.getters.user)
</script>
