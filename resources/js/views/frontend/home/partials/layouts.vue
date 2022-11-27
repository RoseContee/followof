<template>
    <header-menu />

    <div class="container pt-4 pb-5">
        <div class="row align-items-center mt-5">
            <div class="col-lg-8">

                <router-view />

            </div>
            <div class="col-lg-4 text-center mt-5 mt-lg-0">
                <video :src="asset('/images/video/intro.mov')" controls autoplay loop
                       class="intro-video"></video>
            </div>
        </div>
    </div>

    <creators-area v-if="route.name === 'index'" />

    <faqs-area v-if="route.name === 'index'" />

    <footer-area />
</template>

<script setup>
import HeaderMenu from './header'
import CreatorsArea from './creators'
import FaqsArea from './faqs'
import FooterArea from './footer'

import { useRoute } from 'vue-router'
import { asset } from '@/lib/helpers'

const route = useRoute()
</script>
