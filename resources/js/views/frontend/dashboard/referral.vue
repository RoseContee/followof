<template>
    <h3 class="mb-4">Referral</h3>

    <p>Share this link with your friends and other creators.
        By using your link they will get 50% off for lifetime
        and you will earn $50 for each new user that upgrades
        their account.</p>

    <div class="row mb-4">
        <div class="col-md-7 col-lg-6 col-xl-5">
            <div class="input-group">
                <div class="form-control custom-control d-flex align-items-center text-truncate">
                    {{ referral_link }}
                </div>
                <button id="copy-to-clipboard" class="btn btn-secondary" v-show="referral_link"
                        v-clipboard:copy="referral_link" v-clipboard:success="onCopy"
                        data-bs-toggle="tooltip" title="Copy to clipboard">
                    Copy
                </button>
                <button class="btn btn-primary" @click="createReferral" v-if="!referral_link">Create</button>
            </div>
        </div>
    </div>

    <h3 class="mb-3">Tracking</h3>
    <div class="d-md-flex">
        <p class="d-flex align-items-center">
            Clicks: <b class="ms-2">23</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Sign ups: <b class="ms-2">2</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Upgrades: <b class="ms-2">1</b>
        </p>
        <p class="d-flex align-items-center ms-0 ms-md-4">
            Balance: <b class="ms-2">$50</b>
        </p>
        <!--<p class="d-flex align-items-center ms-0 ms-md-4">
            <a href="javascript:void(0)" class="text-primary text-decoration-none">Withdraw Balance</a>
        </p>-->
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Tooltip } from 'bootstrap'
import request from '@/axios/request/user/auth'

const referral_link = ref('')

let tooltip

onMounted(() => {
    request.referral().then(({ data }) => {
        referral_link.value = data.referral_link
    })
    const tooltipElement = document.getElementById('copy-to-clipboard')
    tooltip = new Tooltip(tooltipElement, {
        container: 'body',
        trigger : 'hover'
    })
})

const onCopy = () => {
    document.querySelector('.tooltip-inner').innerHTML = 'Copied!'
    tooltip.update()
}

const createReferral = () => {
    request.createReferral().then(({ data }) => {
        referral_link.value = data.referral_link
    })
}
</script>
