<template>
    <aside class="sidebar" :class="{'collapsed': toggleSidebar}">
        <div class="sidebar-content">
            <a href="javascript:void(0)" class="d-block navbar-brand fs-3 p-4">
                <img :src="asset(Logo)" alt="Logo" style="width: 60px;" class="rounded-pill">
                <b class="ms-2">Follow</b>OF
            </a>
            <nav class="navbar">
                <ul class="navbar-nav">
                    <menu-item v-for="(menu, index) in menuItems" :key="index" :menu="menu" />
                </ul>
            </nav>
        </div>
    </aside>
</template>

<script setup>
import Logo from '@assets/images/logo/logo.png'
import MenuItem from './item'

import { toRefs } from 'vue'
import { asset } from '@/lib/helpers'

const props = defineProps({
    toggleSidebar: Boolean,
    menuItems: Array,
})

const { toggleSidebar, menuItems } = toRefs(props)
</script>
