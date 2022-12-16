<template>
    <nav class="navbar navbar-expand-sm">
        <div class="container">
            <router-link class="navbar-brand fs-3" :to="{name: 'index'}">
                <img :src="asset(Logo)" alt="Logo" style="width: 60px;" class="rounded-pill">
                <b class="ms-2">Follow</b>OF
            </router-link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainMenu">
                <ul class="navbar-nav text-center ms-auto">
                    <li class="nav-item me-0 me-sm-4">
                        <router-link class="nav-link text-dark" :to="{name: 'contact'}">
                            Contact
                        </router-link>
                    </li>
                    <li class="nav-item" v-if="loggedIn">
                        <router-link class="nav-link text-dark" :to="{name: 'dashboard'}">
                            My Account
                        </router-link>
                    </li>
                    <li class="nav-item" v-else>
                        <router-link class="nav-link text-dark" :to="{name: 'login'}">
                            Login <font-awesome-icon icon="arrow-right-to-bracket" />
                        </router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    <div class="container" v-if="!subscribed && offer && !['privacy', 'install-guide'].includes(route.name)">
        <div class="alert alert-success mt-3">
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
    </div>
</template>

<script setup>
import Logo from '@assets/images/logo/logo.png'

import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
import { asset } from '@/lib/helpers'

const store = useStore()
const route = useRoute()

const subscribed = computed(() => store.getters.subscribed)
const loggedIn = computed(() => !!store.getters.user)
const offer = computed(() => store.getters.applied_offer)
</script>
