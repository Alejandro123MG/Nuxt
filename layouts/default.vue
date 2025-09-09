<script setup>
import Sidebar from '~/components/Sidebar.vue'
import { useMainStore } from '~/stores/main'

const store = useMainStore()
</script>

<template>
  <div class="flex min-h-screen" :style="{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Contenido principal -->
    <div class="flex flex-col flex-1">
      <!-- Header -->
      <header class="p-4 shadow-md flex justify-between items-center"
              :style="{ backgroundColor: 'var(--color-card)', color: 'var(--color-card-text)' }">
        <h1 class="text-xl font-bold">Mi App con Sidebar</h1>
        <button 
          @click="store.toggleDarkMode" 
          class="px-3 py-1 rounded"
          :style="{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }"
        >
          {{ store.isDark ? '☀️ Claro' : '🌙 Oscuro' }}
        </button>
      </header>

      <!-- Main -->
      <main class="flex-1 p-6">
        <nuxt-page />
      </main>

      <!-- Footer -->
      <footer class="text-center p-4"
              :style="{ backgroundColor: 'var(--color-card)', color: 'var(--color-card-text)' }">
        © 2025 - Mi App con Nuxt + Tailwind
      </footer>
    </div>
  </div>
</template>
