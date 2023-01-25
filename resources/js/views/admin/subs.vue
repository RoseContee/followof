<template>
    <h3 class="mb-4">Subs</h3>
    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine mt-4 vh-100"
        :enableCellTextSelection="true"
        :animateRows="true"
        :pagination="true"
        :paginationPageSize="25"
        :modules="modules"
        :defaultColDef="defaultColDef"
        :gridOptions="gridOptions"
        :columnDefs="columnDefs"
        :rowData="rowData"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import NameCell from '../components/grid/cell/sub-name'
import AvatarCell from '../components/grid/cell/avatar'
import MoneySpentCell from '../components/grid/cell/sub-money-spent'
import MoneySpentTooltip from '../components/grid/tooltip/money-spent'
import StatusCell from '../components/grid/cell/sub-status'
import SelectFilter from '../components/grid/filter/select'
import { defaultColDef, valueFormatter, comparator, filterParams } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const gridOptions = {
    tooltipShowDelay: 0,
}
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
        cellRenderer: AvatarCell,
    },
    {
        headerName: 'Name',
        field: 'name',
        wrapText: true,
        autoHeight: true,
        filter: true,
        filterParams: {textMatcher: filterParams.textMatcher},
        width: 150,
        cellRenderer: NameCell,
    },
    {
        headerName: 'Sub Status',
        field: 'active',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Active', 'Expired']
        },
        width: 105,
    },
    {
        headerName: 'Rebill',
        field: 'rebill',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['-', 'On', 'Off']
        },
        width: 80,
    },
    {
        headerName: 'Sign Up',
        field: 'subscribe_at',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 150,
    },
    {
        headerName: 'Canceled / Renews',
        field: 'expired_at',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 150,
    },
    {
        headerName: 'Total Duration',
        field: 'duration',
        comparator: comparator.durationComparator,
        filter: true,
        width: 150,
    },
    {
        headerName: 'Money Spent',
        field: 'totalSumm',
        width: 120,
        cellRenderer: MoneySpentCell,
        tooltipField: 'totalSumm',
        tooltipComponent: MoneySpentTooltip,
    },
    {
        headerName: 'Action',
        field: 'status',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Followed', 'Pending', 'Skipped - Force', 'Skipped - Premium', 'Skipped - Error']
        },
        width: 175,
        cellRenderer: StatusCell,
    },
    {
        headerName: 'Last Seen',
        field: 'last_seen',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 150,
    },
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
    request.subs().then(({ data }) => store.dispatch('admin/setData', data))
})
</script>
