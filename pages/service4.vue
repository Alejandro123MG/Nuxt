<script setup lang="ts">
import { useUserStore } from "../stores/user"
import { navigateTo } from 'nuxt/app'

const userStore = useUserStore()

// Solo para mostrar info del usuario logueado
const user = userStore.user

const logout = () => {
  userStore.logout()
  navigateTo('/login')
}
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Servicio 4 - Página Protegida</h1>

    <p class="mb-2">Bienvenido, <span class="font-semibold">{{ user?.nombre }}</span>!</p>
    <p class="mb-4">Tu email es: {{ user?.email }}</p>

    <button @click="logout" class="bg-red-600 text-white px-4 py-2 rounded">
      Cerrar sesión
    </button>

    <div class="mt-6 p-4 border rounded bg-gray-100 dark:bg-gray-800 dark:text-white">
      <p>Contenido protegido de Servicio 4.</p>
      <p>Solo visible si estás logueado.</p>
    </div>
  </div>
</template>