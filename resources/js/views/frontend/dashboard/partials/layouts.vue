<template>
    <div class="wrapper">
        <aside class="sidebar" :class="{'collapsed': toggleSidebar}">
            <div class="sidebar-content">
                <a href="javascript:void(0)" class="sidebar-brand">
                    <img :src="$env.root + '/public/images/logo1.png'" alt="Logo" class="rounded-pill">
                    <b>Follow</b>OF
                </a>
                <nav class="navbar">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <router-link class="nav-link active" :to="{name: 'dashboard'}">
                                <font-awesome-icon icon="house-user" class="nav-icon" />
                                Dashboard
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'faq'}">
                                <font-awesome-icon icon="circle-question" class="nav-icon" />
                                Tips and FAQ
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'settings'}">
                                <font-awesome-icon icon="gear" class="nav-icon" />
                                Settings
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'referral'}">
                                <font-awesome-icon icon="sack-dollar" class="nav-icon" />
                                Referral
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" :to="{name: 'feedback'}">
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
            <a class="sidebar-toggle" @click="toggleSidebar = !!toggleSidebar">
                <i class="hamburger align-self-center"></i>
            </a>
            <main class="content">

                <router-view />

            </main>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const toggleSidebar = ref(false)
</script>
