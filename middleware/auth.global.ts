// middleware/auth.global.ts
import { defineNuxtRouteMiddleware} from 'nuxt/app'
import { useUserStore } from "../stores/user"
import { navigateTo } from 'nuxt/app'

export default defineNuxtRouteMiddleware((to) => {
  const userStore = useUserStore()

  // Rutas públicas
  const publicPages = ["/login", "/","/about", "/contact", "/service1", "/service2", "/service3"]

  if (publicPages.includes(to.path)) return

  // Si no hay usuario logueado → redirige a login
  if (!userStore.isLoggedIn) {
    return navigateTo("/login")
  }
})
