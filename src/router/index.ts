import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { public: true },
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { public: true },
    },
    {
      path: '/',
      component: () => import('@/components/AppLayout.vue'),
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/DashboardView.vue'),
        },
        {
          path: 'requirements',
          name: 'Requirements',
          component: () => import('@/views/RequirementListView.vue'),
        },
        {
          path: 'requirements/:id',
          name: 'RequirementDetail',
          component: () => import('@/views/RequirementDetailView.vue'),
        },
        {
          path: 'features',
          name: 'Features',
          component: () => import('@/views/FeatureManageView.vue'),
        },
        {
          path: 'dev-tasks',
          name: 'DevTasks',
          component: () => import('@/views/DevTaskManageView.vue'),
        },
        {
          path: 'qa-tasks',
          name: 'QaTasks',
          component: () => import('@/views/QaTaskManageView.vue'),
        },
        {
          path: 'bugs',
          name: 'Bugs',
          component: () => import('@/views/BugManageView.vue'),
        },
        {
          path: 'employee',
          name: 'Employee',
          component: () => import('@/views/EmployeeTaskView.vue'),
        },
        {
          path: 'project-data',
          name: 'ProjectData',
          component: () => import('@/views/ProjectDataView.vue'),
        },
      ],
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  if (!to.meta.public && !authStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router
