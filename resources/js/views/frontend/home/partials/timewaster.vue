<template>
    <div class="bg-black bg-opacity-003 py-5">
        <div class="container text-center">
            <h2 class="fw-bold">Timewaster inbox helper</h2>
            <p class="text-muted mb-4">
                The tool will help you quickly identify which fans are wasting your time,
                and which are worth responding to</p>
            <div class="row">
                <div class="col-md-6 mt-2">
                    <img :src="asset(Timewaster1a)" alt="Image" class="img-fluid">
                </div>
                <div class="col-md-6 mt-2">
                    <img :src="asset(Timewaster2a)" alt="Image" class="img-fluid">
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import Timewaster1a from '@assets/images/timewaster1a.jpg'
import Timewaster2a from '@assets/images/timewaster2a.jpg'

import { asset } from '@/lib/helpers'
</script>
