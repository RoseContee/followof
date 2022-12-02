import { cloneObject } from '../lib/helpers'

export default {
    namespaced: true,
    state: () => ({
        data: []
    }),
    getters: {
        data: state => state.data
    },
    mutations: {
        SET_DATA: (state, data) => {
            state.data = data
        },
        CLEAR_DATA: (state) => {
            state.data = []
        },
        SORT_DATA: (state, payload) => {
            state.data.sort((a, b) => {
                if (payload.order === 'asc') {
                    return a[payload.field].toString().localeCompare(b[payload.field].toString())
                } else {
                    return b[payload.field].toString().localeCompare(a[payload.field].toString())
                }
            })
        },
        ADD_ITEM: (state, item) => {
            state.data.push(item)
        },
        UPDATE_ITEM: (state, payload) => {
            state.data[payload.index] = payload.item
        },
        UPDATE_ITEMS: (state, payload) => {
            payload.forEach(p => state.data[p.index] = p.item)
        },
        REMOVE_ITEM: (state, index) => {
            state.data = state.data.filter((el, i) => i != index)
        },
        UPDATE_ITEM_FIELD: (state, payload) => {
            state.data[payload.index][payload.field] = payload.value
        },
    },
    actions: {
        setData: ({ commit }, data) => commit('SET_DATA', data),
        clearData: ({ commit }) => commit('CLEAR_DATA'),
        sortData: ({ commit }, payload) => commit('SORT_DATA', payload),
        addItem: ({ commit }, item) => commit('ADD_ITEM', item),
        updateItem: ({ commit }, payload) => commit('UPDATE_ITEM', payload),
        updateItems: ({ commit }, payload) => commit('UPDATE_ITEMS', payload),
        removeItem: ({ commit }, index) => commit('REMOVE_ITEM', index),
        updateItemField: ({ commit }, payload) => commit('UPDATE_ITEM_FIELD', payload)
    }
}
