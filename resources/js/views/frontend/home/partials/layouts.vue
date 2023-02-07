<template>
    <header-menu />

    <div class="container pt-4 pb-5">
        <div class="row align-items-center">
            <div class="col-lg-8">
                <div class="alert alert-success" v-if="!subscribed && offer && !['privacy', 'install-guide'].includes(route.name)">
                    <p v-html="offer.description"></p>
                    <p class="mb-0" v-if="loggedIn">
                        👉 <router-link :to="{name: 'upgrade'}">Upgrade your membership</router-link>
                        to get your discount.
                    </p>
                    <p class="mb-0" v-else>
                        👉 <router-link :to="{name: 'register'}">Start your free trial</router-link>
                        (no credit card required!) to get your discount.
                    </p>
                </div>

                <router-view />

            </div>
            <div class="offset-sm-2 col-sm-8 offset-md-3 col-md-6 offset-lg-0 col-lg-4 mt-5 mt-lg-0">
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
const subscribed = computed(() => store.getters.subscribed)
const offer = computed(() => store.getters.applied_offer)
</script>
