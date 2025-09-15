// /store/user.ts
import { defineStore } from "pinia"
import { ref, computed } from "vue"

// Puedes definir una interfaz para el usuario si conoces su estructura
interface User {
  id: number
  nombre: string
  email: string
  // Agrega más campos según tu modelo
}

interface LoginResponse {
  token: string
  user: User
}

export const useUserStore = defineStore("user", () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)

  const login = async (credentials: { email: string; contraseña: string }) => {
    try {
      const res = await $fetch<LoginResponse>("/api/login", {
        method: "POST",
        body: credentials
      })

      token.value = res.token
      user.value = res.user

      // Guardar token y usuario en localStorage
      if (token.value) {
        localStorage.setItem("token", token.value)
      }
      localStorage.setItem("user", JSON.stringify(user.value))
    } catch (err: any) {
      throw new Error(err?.statusMessage || "Error al iniciar sesión")
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  }

  // Restaurar sesión si hay datos guardados
  if (process.client) {
    const savedToken = localStorage.getItem("token")
    const savedUser = localStorage.getItem("user")
    if (savedToken && savedUser) {
      token.value = savedToken
      try {
        user.value = JSON.parse(savedUser)
      } catch {
        user.value = null
      }
    }
  }

  return { user, token, isLoggedIn, login, logout }
})
