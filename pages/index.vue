
<script setup lang="ts">
import { useHead, useRuntimeConfig } from "nuxt/app"

const siteName = "Pruebs De Nuxt s"
const pageSlug = "/" // ruta relativa de esta página
const title = `${siteName} — Inicio`
const description = "Mi App en Nuxt 3 con dark mode, Pinia y autenticación JWT. Práctica para aprender fullstack."
const imagePath = "/og-image.png" // coloca la imagen en /public/og-image.png

// Obtener base URL desde runtime config (recomendado)
const runtime = useRuntimeConfig()
const rawSiteUrl = runtime?.public?.siteUrl
const baseUrl =
  typeof rawSiteUrl === "string"
    ? rawSiteUrl.replace(/\/$/, "")
    : (process.client ? window.location.origin : "")

// URL absoluta de la página y de la imagen
const canonicalUrl = baseUrl ? `${baseUrl}${pageSlug}` : ""
const imageFull = baseUrl ? `${baseUrl}${imagePath}` : imagePath

useHead({
  title,
  meta: [
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: siteName },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: imageFull },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageFull },
    { name: "theme-color", content: "#0f172a" }
  ],
  link: [
    { rel: "canonical", href: canonicalUrl }
  ],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        url: canonicalUrl || baseUrl || "",
        name: siteName,
        description: description
      })
    }
  ]
})
</script>


<template>
  <div>
    <!-- Contenido de prueba de Tailwind -->
    <div class="bg-blue-500 dark:bg-blue-700 p-6 rounded-lg">
      <div class="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <h1 class="text-3xl font-bold mb-4">Bienvenido a {{ siteName }}</h1>
        <h1 class="text-3xl font-bold text-gray-800 dark:text-gray-200">
          Prueba Tailwind CSS
        </h1>
        <p class="text-red-500 dark:text-red-300 mt-4">
          Si ves este texto en rojo, Tailwind funciona ✅
        </p>
        <div class="mt-4 p-4 bg-green-200 dark:bg-green-900 rounded">
          <p class="text-green-800 dark:text-green-200">
            Si ves este fondo verde, Tailwind funciona ✅
             <NuxtImg
      src="/og-image.png"
      alt="Imagen de ejemplo"
      width="600"
       height="315"
            class="rounded-lg"
            />
          </p>
        </div>
      </div>
    </div>
  </div>
</template>