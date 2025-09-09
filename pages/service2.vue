<script setup>
definePageMeta({ layout: 'default' })

import { useMainStore } from '~/stores/main'

const store = useMainStore()

// No necesitamos fetch si ya está en el store
if (!store.pokemonList) {
  await store.fetchPokemon()
}

const getPokemonId = (url) => url.split('/')[6]
const getPokemonImage = (url) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getPokemonId(url)}.png`
</script>

<template>
  <div class="p-6 rounded-lg" :style="{ backgroundColor: 'var(--color-card)' }">
    <h1 class="text-3xl font-bold mb-6" :style="{ color: 'var(--color-text)' }">Pokémon List - Service2</h1>

    <div v-if="store.error" class="text-red-500">Error: {{ store.error.message }}</div>
    <div v-else-if="!store.pokemonList" class="text-gray-500">Cargando...</div>

    <ul v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <li
        v-for="pokemon in store.pokemonList.results"
        :key="pokemon.name"
        class="p-4 rounded shadow flex flex-col items-center"
        :style="{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }"
      >
        <img :src="getPokemonImage(pokemon.url)" :alt="pokemon.name" class="w-20 h-20 mb-2"/>
        <p class="font-bold capitalize">{{ pokemon.name }}</p>
      </li>
    </ul>
  </div>
</template>
