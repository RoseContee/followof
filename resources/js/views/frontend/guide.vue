<template>
    <header-menu />
    <div class="container mt-4">
        <div class="row">
            <div class="col-md-8 col-lg-6 col-xl-5 mx-auto">
                <div class="alert alert-success mb-5">
                    🎉 Extension installed - Please follow the steps below to get started!
                </div>
                <h3 class="text-center mb-4">Quick Start Guide</h3>
                <div class="guide-box">
                    <div class="step">1</div>
                    <div class="d-flex align-items-center guide-content">
                        <img :src="asset(Pictogram)" alt="pictogram" style="width: 22px;">
                        <div class="ms-2">
                            Look for this icon in the the top right of Chrome and click on it
                        </div>
                    </div>
                </div>
                <div class="guide-box">
                    <div class="step">2</div>
                    <div class="guide-content">
                        <p>Look for this line in the menu that opens</p>
                        <img :src="asset(FollowofTab)" alt="followof" class="shadow">
                        <p class="mt-3 mb-0">
                            Then click on this icon
                            <img :src="asset(Pin)" alt="pin">
                        </p>
                    </div>
                </div>
                <div class="guide-box">
                    <div class="step">3</div>
                    <div class="d-flex align-items-center guide-content">
                        <img :src="asset(Followof)" alt="pictogram" style="width: 22px;">
                        <div class="ms-2">
                            The FollowOF extension icon should appear at the top right.
                            Click on it to and follow the steps to start following fans
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import HeaderMenu from './home/partials/header'
import Pictogram from '@assets/images/guide/pictogram.png'
import FollowofTab from '@assets/images/guide/followof-tab.png'
import Pin from '@assets/images/guide/pin.png'
import Followof from '@assets/images/guide/followof.png'
import { asset } from '@/lib/helpers'
</script>
