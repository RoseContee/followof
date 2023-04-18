<template>
    <h3 class="mb-4">Users</h3>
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
        @cell-clicked="onCellClicked"
        :rowData="rowData"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import AvatarCell from '../../components/grid/cell/avatar'
import SelectFilter from '../../components/grid/filter/select'
import { defaultColDef, valueFormatter, comparator } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const columnDefs = ref([
    {
        headerName: '',
        field: 'avatar',
        sortable: false,
        width: 66,
        cellRenderer: AvatarCell,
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
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Active', 'Deleted']
        },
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
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Yes', 'No']
        },
        width: 100,
    },
    {
        headerName: 'Upgraded?',
        field: 'upgraded',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Yes', 'Yes - Admin', 'Trial', 'No']
        },
        width: 120,
    },
    {
        headerName: 'Total Fans',
        field: 'total_fans',
        valueFormatter: valueFormatter.numberFormat,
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
        headerName: 'Pending Balance',
        field: 'pending_balance',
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
        valueFormatter: params => isNaN(Number(params.value)) ? params.value : `${params.value}%`,
        width: 80,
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

function onCellClicked(params) {
    if (['avatar', 'name'].includes(params.column.colId)) {
        router.push({
            name: 'admin.edit-user',
            params: {id: params.data.id}
        })
    }
}
</script>
