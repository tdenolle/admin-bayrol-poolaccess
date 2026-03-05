import { createRouter, createWebHistory } from 'vue-router'
import ErrorsView from '../views/ErrorsView.vue'
import UpdatesView from '../views/UpdatesView.vue'
import VersionView from '../views/VersionView.vue'

const routes = [
  { path: '/', redirect: '/errors' },
  { path: '/errors', component: ErrorsView, meta: { title: 'Erreurs' } },
  { path: '/updates', component: UpdatesView, meta: { title: 'Mises à jour' } },
  { path: '/version', component: VersionView, meta: { title: 'Version' } },
]

const router = createRouter({
  history: createWebHistory('/bayrol/'),
  routes,
})

export default router
