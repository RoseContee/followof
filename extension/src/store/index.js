import { createStore } from 'vuex'
import followofRequest from '@/service/followof'
import onlyfansRequest from '@/service/onlyfans'

export default createStore({
    state: () => ({
        user: null,
        onlyfans: null,
    }),
    getters: {
        user: state => state.user,
        setting: state => key => (state.user || {})[key],
        onlyfans: state => state.onlyfans,
    },
    mutations: {
        SET_USER: (state, user) => state.user = user,
        UPDATE_USER: (state, user) => state.user && (state.user = {...state.user, ...user}),
        SET_ONLYFANS: (state, onlyfans) => state.onlyfans = onlyfans,
    },
    actions: {
        profile: async ({ commit,dispatch }) => {
            const user = await followofRequest.profile()
            if (user.email) {
                commit('SET_USER', user)
                dispatch('onlyfans')
                return user
            }
            commit('SET_USER', null)
            return null
        },
        updateProfile: ({ commit }, user) => commit('UPDATE_USER', user),
        removeProfile: ({ commit }) => commit('SET_USER', null),
        onlyfans: ({ commit }) => {
            onlyfansRequest.profile().then(data => {
                commit('SET_ONLYFANS', data)
            })
        }
    }
})
