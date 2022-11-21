import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(),
    //history: createWebHashHistory(),
    routes: [
        // =============================================================================
        // Frontend Routes
        // =============================================================================
        {
            path: '/',
            component: () => import('@views/frontend/home/layouts'),
            children: [
                {
                    path: '/',
                    name: 'index',
                    component: () => import('@views/frontend/home/index'),
                },
                {
                    path: '/login',
                    name: 'login',
                    component: () => import('@views/frontend/home/login'),
                },
                {
                    path: '/register',
                    name: 'register',
                    component: () => import('@views/frontend/home/register'),
                },
            ],
        },
        {
            path: '',
            //component: () => import(),
            children: [
                {
                    path: '/dashboard',
                    name: 'dashboard',
                    //component: () => import()
                }
            ]
        }
    ]
})

export default router
