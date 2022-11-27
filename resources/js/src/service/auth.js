import storage from './storage'
import user from '../axios/request/user/guest'
import admin from '../axios/request/admin/guest'

export default {
    userToken: () => storage.get('token'),
    saveUserToken: token => storage.set('token', token),
    removeUserToken: () => storage.remove('token'),
    refreshUserToken: () => user.refreshToken(),

    adminToken: () => storage.get('aToken'),
    saveAdminToken: token => storage.set('aToken', token),
    removeAdminToken: () => storage.remove('aToken'),
    refreshAdminToken: () => admin.refreshToken(),
}
