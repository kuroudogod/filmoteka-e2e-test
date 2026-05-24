import { createRouter, createWebHistory } from 'vue-router'
import MoviesList from '../components/MoviesList.vue'
import MovieDetail from '../components/MovieDetail.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/movies'
    },
    {
      path: '/movies',
      component: MoviesList
    },
    {
      path: '/movies/:title',
      component: MovieDetail
    }
  ]
})

export default router