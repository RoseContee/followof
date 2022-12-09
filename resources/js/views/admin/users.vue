<template>
    <h3 class="mb-4">Users</h3>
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
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import AvatarCell from '../partials/grid/avatar'
import { defaultColDef, valueFormatter, comparator, filterParams } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const components = ref({
    AvatarCell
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
        headerName: 'Status',
        field: 'status',
        filter: true,
        width: 100,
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
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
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
        width: 100,
    },
    {
        headerName: 'Active Fans',
        field: 'active_fans',
        valueFormatter: valueFormatter.numberFormat,
        width: 100,
    },
    {
        headerName: 'Expired Fans',
        field: 'expired_fans',
        valueFormatter: valueFormatter.numberFormat,
        width: 100,
    },
    {
        headerName: 'Lifetime Income',
        field: 'lifetime_income',
        valueFormatter: valueFormatter.currencyFormat,
        width: 100,
    },
    {
        headerName: 'Referral Balance',
        field: 'referral_balance',
        valueFormatter: valueFormatter.currencyFormat,
        width: 100,
    },
    {
        headerName: '%',
        field: 'percent',
        width: 50,
    },
    {
        headerName: 'Referred',
        field: 'referred',
        filter: true,
        width: 100,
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
    request.users().then(({ data }) => store.dispatch('admin/setData', data))
})
</script>
