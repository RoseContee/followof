<template>
    <h3 class="mb-4">Feedbacks</h3>
    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine w-100 my-4"
        domLayout="autoHeight"
        :animateRows="true"
        :pagination="true"
        :paginationPageSize="25"
        :components="components"
        :gridOptions="gridOptions"
        :defaultColDef="defaultColDef"
        :columnDefs="columnDefs"
        :modules="modules"
        :rowData="rowData"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import AttachCell from '../partials/grid/attach'

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { getDateFromTimestamp, getUTCDate, formattedNumber } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'

const modules = ref([ClientSideRowModelModule])
const store = useStore()
const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])
const components = ref({AttachCell})
const gridOptions = ref({})
const defaultColDef = ref({
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
})
const columnDefs = ref([
    {
        headerName: 'Submitted At',
        field: 'created_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 130,
    },
    {
        headerName: 'User',
        field: 'user',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Content',
        field: 'content',
        wrapText: true,
        autoHeight: true,
        filter: true,
        width: 700,
    },
    {
        headerName: 'attach',
        field: 'attach',
        filter: true,
        width: 200,
        cellRenderer: 'AttachCell',
    },
])

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.feedbacks().then(({ data }) => store.dispatch('admin/setData', data))
})

function dateFormat(params) {
    return getUTCDate(params.value, true)
}

function dateComparator(value1, value2) {
    return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
}
</script>
