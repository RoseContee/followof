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
            if (this.filter === '') {
                this.params.parentFilterInstance(instance => {
                    instance.onFloatingFilterChanged(null, null)
                })
            } else {
                this.params.parentFilterInstance(instance => {
                    instance.onFloatingFilterChanged('equals', this.filter)
                })
            }
        },
        onParentModelChanged(parentModel) {
            if (!parentModel) this.filter = ''
            else this.filter = parentModel.filter
        }
    }
}
</script>
