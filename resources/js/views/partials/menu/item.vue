<template>
    <li class="nav-item">
        <router-link class="nav-link"
                     :class="{'active': [route.name, route.meta.parent].includes(menu.name),
                      'justify-content-between': menu.name === 'admin.feedbacks'}"
                     :to="{name: menu.name}">
            <font-awesome-icon class="nav-icon me-3" v-if="menu.icon"
                               :icon="menu.icon" />
            {{ menu.text }}
            <span class="badge bg-info" v-if="menu.name === 'admin.feedbacks' && number">{{ number }}</span>
        </router-link>
    </li>
</template>

<script setup>
import { ref, toRefs, onBeforeMount } from 'vue'
import { useRoute } from 'vue-router'
import request from '@/axios/request/admin/auth'

const props = defineProps({
    menu: Object
})

const route = useRoute()

const { menu } = toRefs(props)
const number = ref(0)

onBeforeMount(() => {
    if (menu.value.name === 'admin.feedbacks') {
        request.unReadFeedback().then(({ data }) => {
            number.value = data.number
        })
    }
})
</script>
