<template>
    <div class="d-flex align-items-center h-100">
        <div class="avatar avatar-w-30">
            <img :src="params.value" v-if="params.value"
                 class="img-fluid" alt="avatar">
            <font-awesome-icon icon="user" v-else/>
        </div>
    </div>
</template>
