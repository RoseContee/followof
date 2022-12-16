<template>
    <h3 class="mb-4">Extension Logs</h3>
    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine mt-4 vh-100"
        :enableCellTextSelection="true"
        :animateRows="true"
        :pagination="true"
        :paginationPageSize="25"
        :modules="modules"
        :defaultColDef="defaultColDef"
        :columnDefs="columnDefs"
        :rowData="rowData"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import ContentCell from '../components/grid/cell/feedback-content'
import { defaultColDef, valueFormatter, comparator } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const columnDefs = ref([
    {
        headerName: 'Date',
        field: 'created_at',
        valueFormatter: valueFormatter.dateTimeFormat,
        comparator: comparator.dateComparator,
        width: 130,
    },
    {
        headerName: 'Username',
        field: 'username',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Email',
        field: 'email',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Type',
        field: 'type',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Log',
        field: 'log',
        filter: true,
        wrapText: true,
        autoHeight: true,
        sortable:false,
        width: 700,
        cellRenderer: ContentCell,
    },
    {
        headerName: '',
        width: 50,
    }
])

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.logs().then(({ data }) => store.dispatch('admin/setData', data))
})
</script>
