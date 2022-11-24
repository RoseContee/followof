import storage from './storage'
import userRequest from '../axios/request/user/guest'
import adminRequest from '../axios/request/admin/guest'

export default {
    userToken: () => {
        return storage.get('token')
    },

    saveUserToken: token => {
        storage.set('token', token)
    },

    removeUserToken: () => {
        storage.remove('token')
    },

    userRefreshToken: () => {
        return userRequest.refreshToken()
    },

    adminToken: () => {
        return storage.get('aToken')
    },

    saveAdminToken: token => {
        storage.set('aToken', token)
    },

    removeAdminToken: () => {
        storage.remove('aToken')
    },

    adminRefreshToken: () => {
        return adminRequest.refreshToken()
    },
}
