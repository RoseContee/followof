<template>
    <router-link :to="{name: 'admin.edit-withdrawal', params: {id: params.data.id}}">
        {{ params.value }}
    </router-link>
</template>
