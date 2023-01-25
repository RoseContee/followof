<template>
    <aside class="sidebar" :class="{'collapsed': toggleSidebar}">
        <div class="sidebar-content">
            <a href="javascript:void(0)" class="d-block navbar-brand fs-3 p-4">
                <img :src="asset(Logo)" alt="Logo" style="width: 60px;" class="rounded-pill">
                <b class="ms-2">Follow</b>OF
            </a>
            <p class="text-center small mb-0" :class="{'text-muted': percent <= 85, 'text-danger': percent > 85}"
               v-if="route.meta.guard === 'auth:admin'">
                {{ usage }}GB / {{ total }}GB ({{ percent }}%)
            </p>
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

import { ref, toRefs, onBeforeMount } from 'vue'
import { useRoute } from 'vue-router'
import request from '@/axios/request/admin/auth'
import { asset } from '@/lib/helpers'

const route = useRoute()

const props = defineProps({
    toggleSidebar: Boolean,
    menuItems: Array,
})

const { toggleSidebar, menuItems } = toRefs(props)
const usage = ref(0), total = ref(0), percent = ref(0)

onBeforeMount(() => {
    if (route.meta.guard === 'auth:admin') {
        request.usage().then(({data}) => {
            usage.value = data.usage
            total.value = data.total
            percent.value = data.percent
        })
    }
})
</script>
