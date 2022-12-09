<template>
    <div class="bg-black bg-opacity-003 py-5">
        <div class="container text-center">
            <div class="row">
                <div class="col-12 offset-md-2 col-md-8">
                    <h5 class="fst-italic mb-4">
                        "Built by onlyfans creators, for onlyfans creators - we have used this tool on our own accounts
                        to save time, increase our sub retention and messaging earnings."
                    </h5>
                    <img :src="asset(Olivia)" alt="Olivia" class="img-fluid creator-img">
                    <h6 class="mt-2">Olivia</h6>
                    <p class="text-muted mb-0">Top 0.02% Onlyfans Creator</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import Olivia from '@assets/images/olivia.png'

import { asset } from '@/lib/helpers'
</script>
