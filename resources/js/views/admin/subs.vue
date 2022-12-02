<template>
    <h3 class="mb-4">Subs</h3>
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
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import NameCell from '../partials/grid/name'
import AvatarCell from '../partials/grid/avatar'
import StatusCell from '../partials/grid/status'
const modules = ref([ClientSideRowModelModule])

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { getDateFromTimestamp, getUTCDate, formattedNumber } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'
const store = useStore()

const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])
const components = ref({
    NameCell, AvatarCell, StatusCell
})
const defaultColDef = ref({
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
})
const columnDefs = ref([
    {
        headerName: 'Owner',
        field: 'owner',
        filter: true,
        width: 150,
    },
    {
        headerName: '',
        field: 'avatar',
        sortable: false,
        width: 66,
        cellRenderer: 'AvatarCell',
    },
    {
        headerName: 'Name',
        field: 'name',
        wrapText: true,
        autoHeight: true,
        filter: true,
        width: 150,
        cellRenderer: 'NameCell',
    },
    {
        headerName: 'Email',
        field: 'email',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Sign Up',
        field: 'subscribed_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 130,
    },
    {
        headerName: 'Canceled',
        field: 'expired_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 130,
    },
    {
        headerName: 'Total Duration',
        field: 'duration',
        filter: true,
        width: 100,
    },
    {
        headerName: 'Money Spent',
        field: 'money_spent',
        valueFormatter: currencyFormat,
        filter: true,
        width: 105,
    },
    {
        headerName: 'Action',
        field: 'status',
        filter: true,
        width: 105,
        cellRenderer: 'StatusCell',
    },
    {
        headerName: 'Last Seen',
        field: 'last_seen',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 130,
    },
])

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.subs().then(({ data }) => store.dispatch('admin/setData', data))
})

function dateFormat(params) {
    return getUTCDate(params.value, true)
}

function dateComparator(value1, value2) {
    return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
}

function currencyFormat(params) {
    if (params.value === '-') return '-'
    const number = formattedNumber(params.value)
    return number ? `$${number}` : ''
}
</script>
