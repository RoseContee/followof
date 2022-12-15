<template>
    <div class="ag-floating-filter-input">
        <select class="ag-select" v-model="filter" v-on:change="onFiltering()">
            <option value=""></option>
            <option :value="value" v-for="value in params.availableValues">
                {{ value }}
            </option>
        </select>
    </div>
</template>

<script>
export default {
    data() {
        return {
            filter: '',
        }
    },
    methods: {
        onFiltering() {
            this.params.parentFilterInstance(instance => {
                if (this.filter === '') instance.onFloatingFilterChanged(null, null)
                else instance.onFloatingFilterChanged('equal', this.filter)
            })
        },
        onParentModelChanged(parentModel) {
            if (!parentModel) this.filter = ''
            else this.filter = parentModel.filter
        }
    }
}
</script>
