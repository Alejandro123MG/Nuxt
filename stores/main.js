import { defineStore } from 'pinia'
import { useFetch } from '#app'

export const useMainStore = defineStore('main', () => {
  // Modo oscuro
  const isDark = ref(false)

  const toggleDarkMode = () => {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  // Lista de Pokémon
  const pokemonList = ref(null)
  const error = ref(null)

  const fetchPokemon = async () => {
    if (!pokemonList.value) {
      try {
        const { data, error: fetchError } = await useFetch('https://pokeapi.co/api/v2/pokemon?limit=20')
        pokemonList.value = data.value
        error.value = fetchError.value
      } catch (err) {
        error.value = err
      }
    }
  }

  return { isDark, toggleDarkMode, pokemonList, error, fetchPokemon }
})
