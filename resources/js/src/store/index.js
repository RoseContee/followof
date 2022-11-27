import { createStore } from 'vuex'
import user from './user'
import { cloneObject } from '../lib/helpers'
import request from '../axios/request/home'

const store = createStore({
    modules: {
        user: user
    },
    state: () => ({
        settings: {
            faqs: [],
            plans: [],
        },
        offer: null,
    }),
    getters: {
        faqs: state => cloneObject(state.settings.faqs),
        plans: state => cloneObject(state.settings.plans),
        base_plan: state => cloneObject(state.settings.plans.find(plan => !!plan.default)),
        settings: state => cloneObject(state.settings),
        setting: state => key => state.settings[key],
        offer: state => cloneObject(state.offer),
    },
    mutations: {
        SET_SETTINGS: (state, settings) => state.settings = {...settings},
        SET_OFFER: (state, offer) => state.offer = offer
    },
    actions: {
        fetchSettings: ({ commit }) => {
            request.settings().then(({ data }) => {
                commit('SET_SETTINGS', data)
            })
        }
    }
})

export default store
