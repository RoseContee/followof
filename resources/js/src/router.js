import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import authService from './service/auth'

const router = createRouter({
    history: createWebHistory(),
    //history: createWebHashHistory(),
    routes: [
        // =============================================================================
        // Frontend Routes
        // =============================================================================
        {
            path: '/',
            component: () => import('@views/frontend/layouts'),
            children: [
                {
                    path: '/',
                    component: () => import('@views/frontend/home/partials/layouts'),
                    children: [
                        {
                            path: '/',
                            name: 'index',
                            component: () => import('@views/frontend/home/index'),
                        },
                        {
                            path: '/contact',
                            name: 'contact',
                            component: () => import('@views/frontend/home/contact'),
                        },
                        {
                            path: '/login',
                            name: 'login',
                            component: () => import('@views/frontend/home/login'),
                            meta: {
                                guard: 'guest:user'
                            }
                        },
                        {
                            path: '/password/forgot',
                            name: 'forgot-password',
                            component: () => import('@views/frontend/home/forgot-password'),
                            meta: {
                                guard: 'guest:user'
                            }
                        },
                        {
                            path: '/password/reset',
                            name: 'reset-password',
                            component: () => import('@views/frontend/home/reset-password'),
                            meta: {
                                guard: 'guest:user'
                            }
                        },
                        {
                            path: '/register',
                            name: 'register',
                            component: () => import('@views/frontend/home/register'),
                            meta: {
                                guard: 'guest:user'
                            }
                        },
                    ],
                },
                {
                    path: '/install-guide',
                    name: 'install-guide',
                    component: () => import('@views/frontend/guide'),
                },
                {
                    path: '/',
                    component: () => import('@views/partials/layouts'),
                    meta: {
                        guard: 'auth:user'
                    },
                    children: [
                        {
                            path: '/dashboard',
                            name: 'dashboard',
                            component: () => import('@views/frontend/dashboard/index'),
                        },
                        {
                            path: '/faq',
                            name: 'faq',
                            component: () => import('@views/frontend/dashboard/faq'),
                        },
                        {
                            path: '/settings',
                            name: 'settings',
                            component: () => import('@views/frontend/dashboard/settings'),
                        },
                        {
                            path: '/upgrade',
                            name: 'upgrade',
                            component: () => import('@views/frontend/dashboard/upgrade'),
                        },
                        {
                            path: '/referral',
                            name: 'referral',
                            component: () => import('@views/frontend/dashboard/referral'),
                        },
                        {
                            path: '/feedback',
                            name: 'feedback',
                            component: () => import('@views/frontend/dashboard/feedback'),
                        },
                        {
                            path: '/logout',
                            name: 'logout',
                            component: () => import('@views/frontend/dashboard/logout'),
                        },
                    ]
                },
            ]
        },
        // =============================================================================
        // Admin Routes
        // =============================================================================
        {
            path: '/admin',
            children: [
                {
                    path: '/admin',
                    component: () => import('@views/admin/auth/layouts'),
                    meta: {
                        guard: 'guest:admin'
                    },
                    children: [
                        {
                            path: '/admin',
                            name: 'admin',
                            redirect: {name: 'admin.login'}
                        },
                        {
                            path: '/admin/login',
                            name: 'admin.login',
                            component: () => import('@views/admin/auth/login'),
                        },
                        {
                            path: '/admin/password/forgot',
                            name: 'admin.forgot-password',
                            component: () => import('@views/admin/auth/forgot-password'),
                        },
                        {
                            path: '/admin/password/reset',
                            name: 'admin.reset-password',
                            component: () => import('@views/admin/auth/reset-password'),
                        },
                    ],
                },
                {
                    path: '/admin',
                    component: () => import('@views/partials/layouts'),
                    meta: {
                        guard: 'auth:admin'
                    },
                    children: [
                        {
                            path: '/admin/dashboard',
                            name: 'admin.dashboard',
                            redirect: {name: 'admin.users'}
                        },
                        {
                            path: '/admin/users',
                            name: 'admin.users',
                            component: () => import('@views/admin/users'),
                        },
                        {
                            path: '/admin/subs',
                            name: 'admin.subs',
                            component: () => import('@views/admin/subs'),
                        },
                        {
                            path: '/admin/faqs',
                            name: 'admin.faqs',
                            component: () => import('@views/admin/faqs'),
                        },
                        {
                            path: '/admin/feedbacks',
                            name: 'admin.feedbacks',
                            component: () => import('@views/admin/feedbacks'),
                        },
                        {
                            path: '/admin/offers',
                            name: 'admin.offers',
                            component: () => import('@views/admin/offers'),
                        },
                        {
                            path: '/admin/withdrawals',
                            name: 'admin.withdrawals',
                            component: () => import('@views/admin/withdrawals'),
                        },
                        {
                            path: '/admin/withdrawals/:id',
                            name: 'admin.edit-withdrawal',
                            component: () => import('@views/admin/withdrawals/edit'),
                            meta: {
                                parent: 'admin.withdrawals'
                            }
                        },
                        {
                            path: '/admin/settings',
                            name: 'admin.settings',
                            component: () => import('@views/admin/settings'),
                        },
                        {
                            path: '/admin/logout',
                            name: 'admin.logout',
                            component: () => import('@views/admin/logout'),
                        },
                    ],
                },
                {
                    path: '/admin/:pathMatch(.*)*',
                    redirect: {name: 'admin'},
                }
            ]
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            redirect: '/'
        }
    ]
})

router.beforeEach((to, from) => {
    to.query.authsession && authService.saveUserToken(to.query.authsession)
    const token = authService.userToken(), aToken = authService.adminToken()
    if (to.meta.guard === 'guest:user' && token) {
        return {name: 'dashboard'}
    } else if (to.meta.guard === 'auth:user' && !token) {
        return {name: 'login'}
    } else if (to.meta.guard === 'guest:admin' && aToken) {
        return {name: 'admin.dashboard'}
    } else if (to.meta.guard === 'auth:admin' && !aToken) {
        return {name: 'admin.login'}
    }
})

export default router
