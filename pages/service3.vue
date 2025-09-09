<script setup>
import { ref, onMounted } from "vue"

definePageMeta({
  layout: "default"
})

// Estado
const newUser = ref({ name: "", email: "" })
const users = ref([])

// Funciones
const fetchUsers = async () => {
  const data = await $fetch("/api/users")
  users.value = data || []
}

const addUser = async () => {
  await $fetch("/api/users", {
    method: "POST",
    body: newUser.value,
  })
  await fetchUsers() // recargar lista
  newUser.value = { name: "", email: "" }
}

// Ejecutar al montar
onMounted(fetchUsers)
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Gestión de Usuarios</h1>

    <!-- Formulario -->
    <form @submit.prevent="addUser" class="mb-6 space-y-2">
      <input
        v-model="newUser.name"
        placeholder="Nombre"
        class="border p-2 rounded w-full"
      />
      <input
        v-model="newUser.email"
        placeholder="Email"
        class="border p-2 rounded w-full"
      />
      <button
        class="bg-blue-600 text-white px-4 py-2 rounded"
        type="submit"
      >
        Agregar
      </button>
    </form>

    <!-- Lista de usuarios -->
    <ul class="space-y-2">
      <li
        v-for="user in users"
        :key="user._id"
        class="p-2 border rounded"
      >
        {{ user.name }} - {{ user.email }}
      </li>
    </ul>
  </div>
</template>
