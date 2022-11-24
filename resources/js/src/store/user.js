import request from '../axios/request/user/auth'

export default {
    state: () => ({
        user: null
    }),
    mutations: {
        setUser: (state, user) => state.user = user
    },
    actions: {
        getUser: ({ commit }) => {
            request.profile().then(response => {
                commit('setUser', response.data)
            }).catch(err => {
                commit('setUser', null)
            })
        },
        userLogout: ({ commit }) => {
            commit('setUser', null)
        }
    },
    getters: {
        user: state => state.user
    }
}
