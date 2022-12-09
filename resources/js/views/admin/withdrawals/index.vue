<template>
    <h3 class="mb-4">Withdrawals</h3>
    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine w-100 my-4"
        domLayout="autoHeight"
        :enableCellTextSelection="true"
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
import { defaultColDef, valueFormatter, comparator, } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const components = ref({
    LinkCell, StatusCell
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
        valueFormatter: valueFormatter.currencyFormat,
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
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 150,
    },
])
function onCellClicked(params) {
    router.push({
        name: 'admin.edit-withdrawal',
        params: {id: params.data.id}
    })
}

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import request from '@/axios/request/admin/auth'

const store = useStore()
const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.withdrawals().then(({ data }) => store.dispatch('admin/setData', data))
})
</script>
