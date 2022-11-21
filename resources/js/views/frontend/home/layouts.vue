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
                    <li class="nav-item">
                        <router-link class="nav-link text-dark" :to="{name: 'login'}">
                            Login <font-awesome-icon icon="arrow-right-from-bracket" />
                        </router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    <div class="container">
        <div class="alert alert-success mt-3">
            <p><b>You've received a 50% lifetime discount!</b></p>
            👉<router-link :to="{name: 'register'}">Start your free trial</router-link>
            (no credit card required!) to get your discount.
        </div>
    </div>

    <router-view />

    <div class="container py-4">
        <div class="row">
            <div class="col-12 offset-md-3 col-md-6">
                <div class="text-center text-muted px-lg-5">
                    <h6>Contact us</h6>
                    <p class="small">OfAutoFollower.com is not affiliated with, sponsored by, or endorsed by
                        OnlyFans.com. OnlyFans® is a registered trademark of Fenix International Limited.</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
