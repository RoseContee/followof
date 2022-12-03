<template>
    <h3 class="mb-4">Withdrawals</h3>
    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine w-100 my-4"
        domLayout="autoHeight"
        :animateRows="true"
        :pagination="true"
        :paginationPageSize="25"
        :modules="modules"
        :components="components"
        :defaultColDef="defaultColDef"
        :columnDefs="columnDefs"
        :rowData="rowData"
        @cell-clicked="onCellClicked"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import StatusCell from './cell/status'
import LinkCell from './cell/link'
const modules = ref([ClientSideRowModelModule])

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { getDateFromTimestamp, getUTCDate } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])
const components = ref({LinkCell, StatusCell})
const defaultColDef = ref({
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
})
const columnDefs = ref([
    {
        headerName: 'Email',
        field: 'email',
        cellRenderer: 'LinkCell',
        filter: true,
        width: 250,
    },
    {
        headerName: 'Country',
        field: 'country',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Amount',
        field: 'amount',
        valueFormatter: params => `$${params.value}`,
        width: 100,
    },
    {
        headerName: 'Status',
        field: 'status',
        filter: true,
        width: 110,
        cellRenderer: 'StatusCell',
    },
    {
        headerName: 'Reason',
        field: 'reason',
        wrapText: true,
        autoHeight: true,
        width: 350,
    },
    {
        headerName: 'Requested On',
        field: 'created_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 150,
    },
])

function onCellClicked(params) {
    router.push({
        name: 'admin.edit-withdrawal',
        params: {id: params.data.id}
    })
}

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.withdrawals().then(({ data }) => store.dispatch('admin/setData', data))
})

function dateFormat(params) {
    return getUTCDate(params.value, true)
}

function dateComparator(value1, value2) {
    return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
}
</script>
