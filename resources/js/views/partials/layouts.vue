<template>
    <div class="wrapper">
        <menu-area :toggle-sidebar="toggleSidebar" :menu-items="menuItems" />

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
import MenuArea from './menu'
import adminMenuItems from '@/menu/admin'
import frontendMenuItems from '@/menu/frontend'

import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const toggleSidebar = ref(false)
const menuItems = route.meta.guard === 'auth:user' ? frontendMenuItems : adminMenuItems
</script>
