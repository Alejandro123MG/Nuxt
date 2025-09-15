<!-- components/Sidebar.vue -->
<template>
  <aside
    class="sidebar w-64 p-4"
    :style="{ backgroundColor: 'var(--color-card)', color: 'var(--color-card-text)' }"
  >
    <ul>
      <li class="mb-4">
        <NuxtLink
          to="/"
          class="text-xl font-bold"
          :style="{ color: 'var(--color-card-text)' }"
        >
          Home
        </NuxtLink>
      </li>
      <li class="mb-4">
        <button
          @click="toggleMenu"
          class="w-full text-xl font-semibold text-left"
          :style="{ color: 'var(--color-card-text)' }"
        >
          Servicios
        </button>
        <ul v-if="isMenuOpen" class="pl-4 mt-2 space-y-2">
          <li>
            <NuxtLink
              to="/service1"
              :style="{ color: 'var(--color-card-text)' }"
            >
              Servicio 1
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/service2"
              :style="{ color: 'var(--color-card-text)' }"
            >
              Servicio 2
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/service3"
              :style="{ color: 'var(--color-card-text)' }"
            >
              Servicio 3
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/service4"
              :style="{ color: 'var(--color-card-text)' }"
            >
              Servicio 4
            </NuxtLink>
            </li>
        </ul>
      </li>
      <li class="mb-4">
        <NuxtLink
          to="/about"
          class="text-xl font-bold"
          :style="{ color: 'var(--color-card-text)' }"
        >
          About
        </NuxtLink>
      </li>
      <li class="mb-4">
        <NuxtLink
          to="/contact"
          class="text-xl font-bold"
          :style="{ color: 'var(--color-card-text)' }"
        >
          Contact
        </NuxtLink>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>
