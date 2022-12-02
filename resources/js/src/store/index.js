import { createStore } from 'vuex'
import user from './user'
import admin from './admin'
import { cloneObject } from '../lib/helpers'
import request from '../axios/request/home'

const store = createStore({
    modules: {
        user: user,
        admin: admin,
    },
    state: () => ({
        geo: null,
        settings: {
            faqs: [],
        },
        offer: null,
    }),
    getters: {
        geo: state => state.geo,
        faqs: state => type => state.settings.faqs.filter(el => el.type === type),
        settings: state => cloneObject(state.settings),
        setting: state => key => (state.settings || {})[key],
        offer: state => cloneObject(state.offer),
        applied_offer: state => {
            return state.offer
                || (state.user.user || {}).offer
                || state.settings.offer
        }
    },
    mutations: {
        SET_GEO: (state, geo) => state.geo = geo,
        SET_SETTINGS: (state, settings) => state.settings = {...settings},
        SET_OFFER: (state, offer) => state.offer = offer,
        CLEAR_OFFER: state => state.offer = null
    },
    actions: {
        getCountry: ({ commit }) => {
            request.country().then(({ data }) => {
                commit('SET_GEO', data)
            })
        },
        fetchSettings: ({ commit }) => {
            request.settings().then(({ data }) => {
                commit('SET_SETTINGS', data)
            })
        },
        clearOffer: ({ commit }) => commit('CLEAR_OFFER')
    }
})
export default store
