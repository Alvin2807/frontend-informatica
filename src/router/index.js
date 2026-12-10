
import Vue from 'vue'
import VueRouter from 'vue-router'
import LoginView from '../views/LoginView.vue'
import BienvenidaView from '@/views/BienvenidaView.vue'

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        name: 'LoginView',
        component: LoginView,
        meta: { guest: true }
    },
    {
        path: '/inicio',
        component: () => import('../views/HomeView.vue'),
        meta: { requiresAuth: true },

        children: [

            {
                path: '',
                name: 'Bienvenida',
                component: BienvenidaView
            },

            {
                path: 'modelos',
                name: 'ModeloView',
                component: () => import('../views/ModeloView.vue'),
                meta: { requiresAuth: true }
            },

            {
                path: 'articulos',
                name: 'ArticulosView',
                component: () => import('../views/ArticulosView.vue'),
                meta: { requiresAuth: true}
            }
        ]
    }
]

const router = new VueRouter({
    mode: 'history',
    routes
})

router.beforeEach((to, from, next) => {

    const autenticado = !!sessionStorage.getItem('token')

    // Si no ha iniciado sesión, no puede entrar a rutas protegidas
    if (to.matched.some(route => route.meta.requiresAuth) && !autenticado) {
        return next('/')
    }

    // Si ya inició sesión, no puede regresar al Login
    if (to.matched.some(route => route.meta.guest) && autenticado) {
        return next('/inicio')
    }

    next()
})

export default router
