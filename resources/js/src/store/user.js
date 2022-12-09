import request from '../axios/request/user/auth'
import { cloneObject } from '../lib/helpers'

export default {
    state: () => ({
        user: null,
        subscription_success: false,
    }),
    getters: {
        user: state => cloneObject(state.user),
        subscription: state => (state.user || {}).subscription,
        subscribed: state => !!((state.user || {}).subscription || {}).active,
        subscription_success: state => state.subscription_success,
    },
    mutations: {
        SET_USER: (state, user) => state.user = user,
        UPDATE_USER: (state, user) => state.user && (state.user = {...state.user, ...user}),
        SET_SUBSCRIPTION_SUCCESS: state => state.subscription_success = true,
        UNSET_SUBSCRIPTION_SUCCESS: state => state.subscription_success = false,
    },
    actions: {
        fetchUser: ({ commit }) => {
            request.profile().then(({ data }) => commit('SET_USER', data))
        },
        updateUser: ({ commit }, user) => commit('UPDATE_USER', user),
        deleteUser: ({ commit }) => commit('SET_USER', null),
        setSubscriptionSuccess: ({ commit }) => commit('SET_SUBSCRIPTION_SUCCESS'),
        unsetSubscriptionSuccess: ({ commit }) => commit('UNSET_SUBSCRIPTION_SUCCESS'),
    }
}
