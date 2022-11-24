export default {
    get: item => {
        let value = localStorage.getItem(item)
        try {
            return JSON.parse(value)
        } catch {
        }
        return value
    },

    set: (key, value) => {
        localStorage.setItem(key, value)
    },

    remove: key => {
        localStorage.removeItem(key)
    },
}
