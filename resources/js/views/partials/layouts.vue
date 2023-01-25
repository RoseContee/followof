<template>
    <div class="wrapper">
        <menu-area :toggle-sidebar="toggleSidebar" :menu-items="menuItems" />

        <div class="main-content">
            <div class="bg-success p-3" v-if="announcement && !closed_announcement">
                <button class="btn-close float-end" v-if="announcement.allow_close"
                        @click="closeAnnouncement"></button>
                {{ announcement.title }}
                <a href="javascript:void(0)" v-if="announcement.description"
                   class="fw-bold text-dark" data-bs-toggle="modal" data-bs-target="#announcementModal">
                    Read More
                </a>
            </div>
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

        <div id="announcementModal" class="modal fade">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content" v-if="(announcement || {}).description">
                    <div class="modal-header">
                        <h4 class="modal-title fw-normal">Announcement!</h4>
                    </div>
                    <div class="modal-body">
                        <p class="white-space-pre-line mb-0">{{ announcement.description }}</p>
                    </div>
                    <div class="modal-footer text-end">
                        <button type="button" class="btn btn-light" data-bs-dismiss="modal">OK</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import MenuArea from './menu'
import adminMenuItems from '@/menu/admin'
import frontendMenuItems from '@/menu/frontend'

import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
import { useCookies } from 'vue3-cookies'

const store = useStore()
const route = useRoute()
const { cookies } = useCookies()

const announcement = computed(() => {
    const announcement = store.getters.setting('announcement')
    if (announcement) closed_announcement.value = cookies.get('announcement') == announcement.id
    return announcement
})
const closed_announcement = ref(false)
const toggleSidebar = ref(false)
const menuItems = route.meta.guard === 'auth:user' ? frontendMenuItems : adminMenuItems

const closeAnnouncement = () => {
    closed_announcement.value = true
    cookies.set('announcement', announcement.value.id)

}
</script>
