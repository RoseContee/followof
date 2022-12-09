<template>
    <div class="subs-action dropdown dropend">
        <button type="button" class="btn btn-default dropdown-toggle" data-bs-toggle="dropdown">
            <font-awesome-icon icon="ellipsis-vertical" />
        </button>
        <ul class="dropdown-menu">
            <li>
                <a href="javascript:void(0)" class="dropdown-item" @click="skipUser(params.data.sub_id)">
                    Skip user
                </a>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { toRef } from 'vue'
const props = defineProps({
    params: Object
})

const skipUser = subId => {
    const params = toRef(props, 'params')
    params.value.context.skipUser(subId)
}
</script>
