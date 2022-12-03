<template>
    <div class="wrapper">
        <aside class="sidebar" :class="{'collapsed': toggleSidebar}">
            <div class="sidebar-content">
                <a href="javascript:void(0)" class="sidebar-brand">
                    <img :src="asset(Logo)" alt="Logo" class="rounded-pill">
                    <b>Follow</b>OF
                </a>
                <nav class="navbar">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.users'}"
                                         :to="{name: 'admin.users'}">
                                Users
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.subs'}"
                                         :to="{name: 'admin.subs'}">
                                Subs
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.faqs'}"
                                         :to="{name: 'admin.faqs'}">
                                FAQ
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.feedbacks'}"
                                         :to="{name: 'admin.feedbacks'}">
                                Feedbacks
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.offers'}"
                                         :to="{name: 'admin.offers'}">
                                Offers
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': [route.name, route.meta.parent].includes('admin.withdrawals')}"
                                         :to="{name: 'admin.withdrawals'}">
                                Withdrawals
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link"
                                         :class="{'active': route.name === 'admin.settings'}"
                                         :to="{name: 'admin.settings'}">
                                Settings
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'admin.logout'}">
                                Logout
                            </router-link>
                        </li>
                    </ul>
                </nav>
            </div>
        </aside>
        <div class="main-content">
            <nav class="navbar">
                <div class="container-fluid">
                    <a class="sidebar-toggle" @click="toggleSidebar = !toggleSidebar">
                        <i class="hamburger align-self-center"></i>
                    </a>
                </div>
            </nav>
            <main class="content">

                <router-view />

            </main>
        </div>
    </div>
</template>

<script setup>
import Logo from '@assets/images/logo/logo1.png'

import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { asset } from '@/lib/helpers'

const route = useRoute(), router = useRouter()

const toggleSidebar = ref(false)
</script>
