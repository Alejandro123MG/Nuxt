// https://nuxt.com/docs/api/configuration/nuxt-config

import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  typescript: {
    typeCheck: false
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/image-edge'
  ],

  css: [
    '~/assets/css/app.css',
  ],

  runtimeConfig: {
    MONGO_URI: process.env.MONGO_URI,
    MONGO_DB: process.env.MONGO_DB,
    JWT_SECRET: process.env.JWT_SECRET,

    public: {
      siteUrl: "http://localhost:3000"
    }
  },

  image: {
    domains: ['raw.githubusercontent.com', 'assets.pokemon.com'],
    format: ['webp', 'png', 'jpeg']
  }
})