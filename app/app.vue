<!-- app.vue -->
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
:root {
  --color-bg: #f3f4f6;   /* fondo claro (gray-100) */
  --color-text: #111827; /* texto oscuro (gray-900) */
  --color-card: #ffffff; /* tarjeta clara */
  --color-card-text: #1f2937; /* texto dentro de tarjeta */
}

.dark {
  --color-bg: #111827;   /* fondo oscuro (gray-900) */
  --color-text: #f3f4f6; /* texto claro (gray-100) */
  --color-card: #1f2937; /* tarjeta oscura */
  --color-card-text: #e5e7eb; /* texto dentro de tarjeta */
}
</style>
