<template>
    <a class="text-decoration-none py-1" style="line-height: 1.5;"
       :href="'https://onlyfans.com/' + params.data.username" target="_blank">
        <p class="text-dark fw-bold mb-0" v-if="params.data.displayName">
            {{ params.data.displayName }}
        </p>
        <p class="text-dark mb-0">
            {{ params.value }}
        </p>
        <p class="text-muted small mb-0">
            @{{ params.data.username }}
        </p>
    </a>
</template>
