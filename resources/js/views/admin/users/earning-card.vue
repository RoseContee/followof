<template>
    <div class="card earning-card">
        <div class="card-body p-3">
            <div class="mb-0" :class="{'collapsed': earning.id !== 'total'}"
                 data-bs-toggle="collapse" :data-bs-target="`#earning-${earning.id}`">
                <div class="row">
                    <h6 class="col-7 mb-0">
                        {{ earning.title }}
                    </h6>
                    <h6 class="col-5 text-end text-muted mb-0">
                        {{ currencyFormat(earning.all.total_net || 0) }}
                        <font-awesome-icon icon="angle-down" class="arrow-down" />
                    </h6>
                </div>
            </div>
            <div :id="`earning-${earning.id}`" class="collapse" :class="{'show': earning.id === 'total'}">
                <div class="mt-3 mb-1">
                    <span class="text-muted">From</span>
                    {{ earning.from }}
                    <span class="text-muted">To</span>
                    {{ earning.to }}
                </div>
                <ul class="stats">
                    <li class="subscriptions">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Subscriptions
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.subscribes && earning.subscribes.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.subscribes && earning.subscribes.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="tips">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Tips
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.tips && earning.tips.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.tips && earning.tips.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="posts">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Posts
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.post && earning.post.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.post && earning.post.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="messages">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Messages
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.chat_messages && earning.chat_messages.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.chat_messages && earning.chat_messages.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="referrals">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Referrals
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.ref && earning.ref.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.ref && earning.ref.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="streams">
                        <div class="row">
                            <div class="col-6 col-sm-4 text-muted earning-type">
                                Streams
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                {{ currencyFormat(earning.stream && earning.stream.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                {{ currencyFormat(earning.stream && earning.stream.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                    <li class="total">
                        <div class="row fw-bold">
                            <div class="col-6 col-sm-4">
                                Total
                            </div>
                            <div class="col-sm-4 d-none d-sm-block text-end">
                                <span class="fw-normal text-muted me-2">GROSS</span>
                                {{ currencyFormat(earning.all.total_gross || 0) }}
                            </div>
                            <div class="col-6 col-sm-4 text-end">
                                <span class="fw-normal text-muted me-2">NET</span>
                                {{ currencyFormat(earning.all.total_net || 0) }}
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { currencyFormat } from '@/lib/helpers'

const { earning } = defineProps({
    earning: Object
})
</script>
