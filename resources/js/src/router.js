import { createRouter, createWebHistory } from 'vue-router'
import authService from './service/auth'

const router = createRouter({
    history: createWebHistory(),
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
                            meta: {
                                title: 'Increase your Onlyfans income - FollowOF'
                            }
                        },
                        {
                            path: '/contact',
                            name: 'contact',
                            component: () => import('@views/frontend/home/contact'),
                            meta: {
                                title: 'Contact Us - FollowOF'
                            }
                        },
                        {
                            path: '/login',
                            name: 'login',
                            component: () => import('@views/frontend/home/login'),
                            meta: {
                                guard: 'guest:user',
                                title: 'Sign in - FollowOF'
                            }
                        },
                        {
                            path: '/password-forgot',
                            name: 'forgot-password',
                            component: () => import('@views/frontend/home/forgot-password'),
                            meta: {
                                guard: 'guest:user',
                                title: 'forgot password? - FollowOF'
                            }
                        },
                        {
                            path: '/password-reset',
                            name: 'reset-password',
                            component: () => import('@views/frontend/home/reset-password'),
                            meta: {
                                guard: 'guest:user',
                                title: 'Reset password - FollowOF'
                            }
                        },
                        {
                            path: '/register',
                            name: 'register',
                            component: () => import('@views/frontend/home/register'),
                            meta: {
                                guard: 'guest:user',
                                title: 'Sign up - FollowOF'
                            }
                        },
                    ],
                },
                {
                    path: '/privacy',
                    name: 'privacy',
                    component: () => import('@views/frontend/privacy'),
                    meta: {
                        title: 'Privacy Policy - FollowOF'
                    }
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
                            meta: {
                                title: 'Dashboard - FollowOF'
                            }
                        },
                        {
                            path: '/faq',
                            name: 'faq',
                            component: () => import('@views/frontend/dashboard/faq'),
                            meta: {
                                title: 'Tip & FAQ - FollowOF'
                            }
                        },
                        {
                            path: '/settings',
                            name: 'settings',
                            component: () => import('@views/frontend/dashboard/settings'),
                            meta: {
                                title: 'Setting - FollowOF'
                            }
                        },
                        {
                            path: '/upgrade',
                            name: 'upgrade',
                            component: () => import('@views/frontend/dashboard/upgrade'),
                            meta: {
                                title: 'Get Premium - FollowOF'
                            }
                        },
                        {
                            path: '/complete-payment',
                            name: 'complete-payment',
                            component: () => import('@views/frontend/dashboard/complete-payment'),
                            meta: {
                                title: 'Complete Payment - FollowOF'
                            }
                        },
                        {
                            path: '/referral',
                            name: 'referral',
                            component: () => import('@views/frontend/dashboard/referral'),
                            meta: {
                                title: 'Referral setting - FollowOF'
                            }
                        },
                        {
                            path: '/feedback',
                            name: 'feedback',
                            component: () => import('@views/frontend/dashboard/feedback'),
                            meta: {
                                title: 'Feedback - FollowOF'
                            }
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
                            meta: {
                                title: 'Sign in | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/password-forgot',
                            name: 'admin.forgot-password',
                            component: () => import('@views/admin/auth/forgot-password'),
                            meta: {
                                title: 'Forgot password? | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/password-reset',
                            name: 'admin.reset-password',
                            component: () => import('@views/admin/auth/reset-password'),
                            meta: {
                                title: 'Reset password | Admin - FollowOF'
                            }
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
                            meta: {
                                title: 'Users | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/users/:id',
                            name: 'admin.edit-user',
                            component: () => import('@views/admin/users/edit'),
                            meta: {
                                parent: 'admin.users',
                                title: 'Edit User | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/subs',
                            name: 'admin.subs',
                            component: () => import('@views/admin/subs'),
                            meta: {
                                title: 'Subs | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/faqs',
                            name: 'admin.faqs',
                            component: () => import('@views/admin/faqs'),
                            meta: {
                                title: 'Users | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/feedbacks',
                            name: 'admin.feedbacks',
                            component: () => import('@views/admin/feedbacks'),
                            meta: {
                                title: 'Feedbacks | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/offers',
                            name: 'admin.offers',
                            component: () => import('@views/admin/offers'),
                            meta: {
                                title: 'Offers | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/withdrawals',
                            name: 'admin.withdrawals',
                            component: () => import('@views/admin/withdrawals'),
                            meta: {
                                title: 'Withdrawals | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/withdrawals/:id',
                            name: 'admin.edit-withdrawal',
                            component: () => import('@views/admin/withdrawals/edit'),
                            meta: {
                                parent: 'admin.withdrawals',
                                title: 'Update Withdrawal Status | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/announcements',
                            name: 'admin.announcements',
                            component: () => import('@views/admin/announcements'),
                            meta: {
                                title: 'Announcements | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/logs',
                            name: 'admin.logs',
                            component: () => import('@views/admin/logs'),
                            meta: {
                                title: 'Extension Logs | Admin - FollowOF'
                            }
                        },
                        {
                            path: '/admin/settings',
                            name: 'admin.settings',
                            component: () => import('@views/admin/settings'),
                            meta: {
                                title: 'Settings | Admin - FollowOF'
                            }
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
    document.title = to.meta.title || 'FollowOF'
})

export default router
