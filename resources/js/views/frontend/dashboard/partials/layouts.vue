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
                            <router-link class="nav-link" :class="{'active': route.name === 'dashboard'}"
                                         :to="{name: 'dashboard'}">
                                <font-awesome-icon icon="house-user" class="nav-icon" />
                                Dashboard
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :class="{'active': route.name === 'faq'}"
                                         :to="{name: 'faq'}">
                                <font-awesome-icon icon="circle-question" class="nav-icon" />
                                Tips and FAQ
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :class="{'active': route.name === 'settings'}"
                                         :to="{name: 'settings'}">
                                <font-awesome-icon icon="gear" class="nav-icon" />
                                Settings
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :class="{'active': route.name === 'referral'}"
                                         :to="{name: 'referral'}">
                                <font-awesome-icon icon="sack-dollar" class="nav-icon" />
                                Referral
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :class="{'active': route.name === 'feedback'}"
                                         :to="{name: 'feedback'}">
                                <font-awesome-icon icon="comment" class="nav-icon" />
                                Feedback
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'logout'}">
                                <font-awesome-icon icon="right-from-bracket" class="nav-icon" />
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
