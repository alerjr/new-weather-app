import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue';
import New from '../views/New.vue';
import News from '../views/News.vue';
import Weather from '../views/Weather.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/new',
            name: 'new',
            component: New
        },
        {
            path: '/news',
            name: 'news',
            component: News
        },
        {
            path: '/weather',
            name: 'weather',
            component: Weather
        },
        {
            path: '/:catchAll(.*)', // Rota para lidar com caminhos não encontrados
            redirect: '/' // Redireciona para a home
        }
    ]
})

export default router;