import request from '../axios/request/user/auth'
import { cloneObject } from '../lib/helpers'

export default {
    state: () => ({
        user: null
    }),
    getters: {
        user: state => cloneObject(state.user),
        subscription: state => (state.user || {}).subscription,
        subscribed: state => !!((state.user || {}).subscription || {}).active
    },
    mutations: {
        SET_USER: (state, user) => state.user = user,
        UPDATE_USER: (state, user) => state.user && (state.user = {...state.user, ...user})
    },
    actions: {
        fetchUser: ({ commit }) => {
            request.profile().then(({ data }) => commit('SET_USER', data))
        },
        updateUser: ({ commit }, user) => commit('UPDATE_USER', user),
        deleteUser: ({ commit }) => commit('SET_USER', null),
    }
}
