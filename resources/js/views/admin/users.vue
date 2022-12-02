<template>
    <h3 class="mb-4">Users</h3>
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
import AvatarCell from '../partials/grid/avatar'

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { getDateFromTimestamp, getUTCDate, formattedNumber } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'

const modules = ref([ClientSideRowModelModule])
const store = useStore()
const router = useRouter()

const rowData = computed(() => store.getters['admin/data'])
const components = ref({AvatarCell})
const defaultColDef = ref({
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
})
const columnDefs = ref([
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
        headerName: 'Sign Up',
        field: 'created_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        width: 130,
    },
    {
        headerName: 'Country',
        field: 'country',
        filter: true,
        width: 100,
    },
    {
        headerName: 'Installed?',
        field: 'extension_installed',
        filter: true,
        width: 100,
    },
    {
        headerName: 'Upgraded?',
        field: 'upgraded',
        filter: true,
        width: 105,
    },
    {
        headerName: 'Active Fans',
        field: 'active_fans',
        valueFormatter: numberFormat,
        width: 105,
    },
    {
        headerName: 'Expired Fans',
        field: 'expired_fans',
        valueFormatter: numberFormat,
        width: 115,
    },
    {
        headerName: 'Lifetime Income',
        field: 'lifetime_income',
        valueFormatter: currencyFormat,
        width: 130,
    },
    {
        headerName: 'Pending Balance',
        field: 'pending_balance',
        valueFormatter: currencyFormat,
        width: 110,
    },
    {
        headerName: '%',
        field: 'percent',
        width: 50,
    },
])

onBeforeMount(() => {
    store.dispatch('admin/clearData')
    request.users().then(({ data }) => store.dispatch('admin/setData', data))
})

function dateFormat(params) {
    return getUTCDate(params.value, true)
}

function numberFormat(params) {
    return formattedNumber(params.value)
}

function currencyFormat(params) {
    if (params.value === '-') return '-'
    const number = formattedNumber(params.value)
    return number ? `$${number}` : ''
}

function dateComparator(value1, value2) {
    return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
}
</script>
