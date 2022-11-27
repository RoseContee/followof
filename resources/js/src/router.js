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
                        },
                        {
                            path: '/password/reset',
                            name: 'reset-password',
                            component: () => import('@views/frontend/home/reset-password'),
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
                    path: '/',
                    component: () => import('@views/frontend/dashboard/partials/layouts'),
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
                {
                    path: '/upgrade',
                    name: 'upgrade',
                    component: () => import('@views/frontend/dashboard/upgrade'),
                    meta: {
                        guard: 'auth:user'
                    },
                },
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
    const token = authService.userToken(), aToken = authService.adminToken()
    if (to.meta.guard === 'guest:user' && token) {
        return {name: 'dashboard'}
    } else if (to.meta.guard === 'auth:user' && !token) {
        return {name: 'login'}
    } else if (to.meta.guard === 'guest:admin' && aToken) {
        return {name: 'dashboard'}
    } else if (to.meta.guard === 'auth:admin' && !aToken) {
        return {name: 'login'}
    }
})

export default router
