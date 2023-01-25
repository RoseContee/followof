<template>
    <div class="subs-action dropdown dropend" v-if="['Followed', 'Pending', 'Skipped - Force'].includes(params.data.status)">
        <button type="button" class="btn btn-default dropdown-toggle" data-bs-toggle="dropdown">
            <font-awesome-icon icon="ellipsis-vertical" />
        </button>
        <ul class="dropdown-menu">
            <li v-if="params.data.status === 'Followed'">
                <a href="javascript:void(0)" class="unfollow-skip dropdown-item px-2"
                   :data-onlyfans="params.data.onlyfans_id" :data-fan="params.data.sub_id">
                    Unfollow and skip
                </a>
            </li>
            <li v-else>
                <a href="javascript:void(0)" class="dropdown-item px-2" @click="changeUser(params.data.sub_id)">
                    {{ params.data.status === 'Skipped - Force' ? 'Allow follow' : 'Skip user' }}
                </a>
            </li>
        </ul>
    </div>
</template>

<script setup>
const { params } = defineProps()

const changeUser = subId => {
    params.context.changeUser(subId)
}
</script>

