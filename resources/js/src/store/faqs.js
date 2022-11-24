import request from '../axios/request/home'

export default {
    state: () => ({
        faqs: []
    }),
    mutations: {
        setFaqs: (state, faqs) => state.faqs = faqs
    },
    actions: {
        getFaqs: ({ commit }) => {
            request.faqs().then(res => commit('setFaqs', res.data))
        }
    },
    getters: {
        faqs: state => state.faqs.map(el => ({question: el.question, answer: el.answer}))
    }
}
