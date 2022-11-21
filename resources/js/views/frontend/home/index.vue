<template>
    <div class="container pt-4 pb-5">
        <div class="row align-items-center mt-5">
            <div class="col-lg-8">
                <h1 class="fw-bolder">Auto Follow Your Expired Fans to <span class="text-primary">Increase</span>
                    Your Active <span class="text-primary">Subs</span> and
                    PPV Mass Message <span class="text-primary">Sales</span></h1>
                <ul class="what-can">
                    <li>100% Safe and Secure</li>
                    <li>Works automatically - Just click a button</li>
                    <li><span class="fw-bold">10-20%</span> of people usually subscribe back to you</li>
                    <li>You can mass-messages all the people you followed</li>
                    <li><span class="fw-bold">Sell PPV / custom content</span> via mass-messages to everyone you followed</li>
                </ul>
                <button class="btn btn-primary" @click="router.push({name: 'register'})">
                    START YOUR FREE TRIAL (no credit card required)
                </button>
                <div class="mt-3">
                    <span class="text-warning">
                        <font-awesome-icon icon="star" />
                        <font-awesome-icon icon="star" />
                        <font-awesome-icon icon="star" />
                        <font-awesome-icon icon="star" />
                        <font-awesome-icon icon="star" />
                    </span>
                    <span class="ms-3">
                        Rated 4.7 starts <span class="text-muted">by over</span> 1000 creators
                    </span>
                </div>
            </div>
            <div class="col-lg-4 text-center mt-5 mt-lg-0">
                <intro-video/>
            </div>
        </div>
    </div>
    <div class="bg-black bg-opacity-003 py-5">
        <div class="container text-center">
            <div class="row">
                <div class="col-12 offset-md-2 col-md-8">
                    <h5 class="fst-italic mb-4">
                        "Built by onlyfans creators, for onlyfans creators - we have used this tool on our own accounts
                        to save time, increase our sub retention and messaging earnings."
                    </h5>
                    <img :src="$env.root + '/public/images/olivia.png'" alt="Olivia" class="img-fluid">
                    <h6 class="mt-2">Olivia</h6>
                    <p class="text-muted mb-0">Top 0.02% Onlyfans Creator</p>
                </div>
            </div>
        </div>
    </div>
    <div class="container text-center py-5">
        <h2 class="fw-bold">Frequently Ask Questions</h2>
        <p class="text-muted">If you have any other questions,
            please <a href="javascript:void(0)" class="text-muted">contact us</a></p>
        <div class="row mt-4">
            <div class="col-12 offset-md-2 col-md-8 offset-lg-3 col-lg-6 col-12 text-start">
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-1">
                        Are there any limits on how many people I can follow?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-1" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-2">
                        Does this tool find ALL my expire fans?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-2" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-3">
                        Does it take any money from my Onlyfans account?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-3" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-4">
                        How long does it take?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-4" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-5">
                        Will this work on my phone (iOS / Android)?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-5" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-6">
                        Is there a support?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-6" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
                <div class="faq-item border-top">
                    <h6 class="mb-0 collapsed" data-bs-toggle="collapse" data-bs-target="#faq-7">
                        I have 2 or more accounts, will this work for all of them?
                        <span class="arrow-down text-muted">
                            <font-awesome-icon icon="angle-down" />
                        </span>
                    </h6>
                    <div id="faq-7" class="mt-3 collapse">
                        This is an answer for your questions.
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import IntroVideo from './partials/intro-video'

import { useRouter } from 'vue-router'

const router = useRouter()
</script>
