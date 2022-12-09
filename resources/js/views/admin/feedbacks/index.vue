<template>
    <h3 class="mb-4">Feedbacks</h3>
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
import ContentCell from './cell/content'
import AttachCell from './cell/attach'
import { defaultColDef, valueFormatter, comparator } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const components = ref({
    AttachCell, ContentCell,
})
const columnDefs = ref([
    {
        headerName: 'Submitted At',
        field: 'created_at',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 130,
    },
    {
        headerName: 'User',
        field: 'user',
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
        headerName: 'Content',
        field: 'content',
        filter: true,
        wrapText: true,
        autoHeight: true,
        sortable:false,
        width: 700,
        cellRenderer: 'ContentCell',
    },
    {
        headerName: 'attach',
        field: 'attach',
        width: 200,
        cellRenderer: 'AttachCell',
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
    request.feedbacks().then(({ data }) => store.dispatch('admin/setData', data))
})
</script>
