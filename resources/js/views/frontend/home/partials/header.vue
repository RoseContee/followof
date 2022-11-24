<template>
    <nav class="navbar navbar-expand-sm">
        <div class="container">
            <router-link class="navbar-brand" :to="{name: 'index'}">
                <img :src="$env.root + '/public/images/logo.png'" alt="Logo" style="width: 60px;" class="rounded-pill">
                <b>Follow</b>OF
            </router-link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainMenu">
                <ul class="navbar-nav text-center ms-auto">
                    <li class="nav-item me-0 me-sm-4">
                        <a class="nav-link text-dark" href="javascript:void(0)">Contact</a>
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
    <div class="container" v-if="!loggedIn">
        <div class="alert alert-success mt-3">
            <p><b>You've received a 50% LIFETIME DISCOUNT because you got referred by @username</b></p>
            👉 <router-link :to="{name: 'register'}">Start your free trial</router-link>
            (no credit card required!) to get your discount.
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const loggedIn = computed(() => !!store.getters.user)
</script>
