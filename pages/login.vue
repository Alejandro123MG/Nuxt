<script setup lang="ts">
import { ref } from "vue"
import { useUserStore } from "../stores/user"
import { navigateTo } from "nuxt/app"

const userStore = useUserStore()

const email = ref("")
const contraseña = ref("")
const error = ref("")

const login = async () => {
  error.value = ""
  try {
    await userStore.login({ email: email.value, contraseña: contraseña.value })
    navigateTo("/service4")
  } catch (err: any) {
    error.value = err?.message || "Error al iniciar sesión"
  }
}
</script>

<template>
  <div class="p-6 max-w-md mx-auto">
    <h1 class="text-2xl font-bold mb-4">Login</h1>
    <input v-model="email" placeholder="Email" class="border p-2 rounded w-full mb-2" />
    <input v-model="contraseña" type="password" placeholder="Contraseña" class="border p-2 rounded w-full mb-2" />
    <button @click="login" class="bg-blue-600 text-white px-4 py-2 rounded w-full">Ingresar</button>
    <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
  </div>
</template>