<template>
  <div>
    <!-- Test 1: Inline styles para comparar -->
    <div style="background-color: red; color: white; padding: 16px; margin: 16px;">
      INLINE: Fondo rojo con texto blanco (debería verse)
    </div>
    
    <!-- Test 2: Clases de Tailwind -->
    <div class="bg-red-500 text-white p-4 m-4">
      TAILWIND: Fondo rojo con texto blanco (debería verse igual que el anterior)
    </div>
    
    <!-- Test 3: Más clases de Tailwind -->
    <div class="bg-blue-600 text-yellow-300 p-8 rounded-lg shadow-xl m-4">
      TAILWIND: Fondo azul, texto amarillo, con sombra y bordes redondeados
    </div>
    
    <!-- Test 4: Sin estilos -->
    <div class="m-4 p-4">
      SIN ESTILOS: Texto normal sin formateo especial
    </div>
    
    <!-- Test 5: Verificación con JavaScript -->
    <div class="m-4 p-4 border-2">
      <h2 class="text-xl font-bold mb-4">Estado de Tailwind:</h2>
      <p>Tailwind CSS está: <span :class="tailwindStatus.class">{{ tailwindStatus.text }}</span></p>
      <p>Archivo CSS cargado: <span :class="cssStatus.class">{{ cssStatus.text }}</span></p>
    </div>
    
    <!-- Test 6: Información del DOM -->
    <div class="m-4 p-4 bg-gray-100">
      <h3 class="font-bold">Información de debug:</h3>
      <p>Hojas de estilo cargadas: {{ stylesheetCount }}</p>
      <p>URL actual: {{ currentUrl }}</p>
      <div v-if="tailwindRules.length > 0">
        <p>Reglas de Tailwind encontradas: {{ tailwindRules.length }}</p>
        <ul class="text-sm">
          <li v-for="rule in tailwindRules.slice(0, 5)" :key="rule">{{ rule }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const tailwindStatus = ref({ text: 'Verificando...', class: 'text-gray-500' })
const cssStatus = ref({ text: 'Verificando...', class: 'text-gray-500' })
const stylesheetCount = ref(0)
const currentUrl = ref('')
const tailwindRules = ref([])

onMounted(() => {
  currentUrl.value = window.location.href
  
  // Contar hojas de estilo
  stylesheetCount.value = document.styleSheets.length
  
  // Verificar si main.css está cargado
  const stylesheets = Array.from(document.styleSheets)
  const mainCssLoaded = stylesheets.some(sheet => {
    return sheet.href && sheet.href.includes('main.css')
  })
  
  if (mainCssLoaded) {
    cssStatus.value = { text: 'CARGADO ✅', class: 'text-green-600 font-bold' }
  } else {
    cssStatus.value = { text: 'NO ENCONTRADO ❌', class: 'text-red-600 font-bold' }
  }
  
  // Verificar si Tailwind está funcionando
  const testElement = document.createElement('div')
  testElement.className = 'bg-red-500'
  testElement.style.display = 'none'
  document.body.appendChild(testElement)
  
  const computedStyle = window.getComputedStyle(testElement)
  const backgroundColor = computedStyle.backgroundColor
  
  document.body.removeChild(testElement)
  
  if (backgroundColor.includes('239, 68, 68') || backgroundColor === 'rgb(239, 68, 68)') {
    tailwindStatus.value = { text: 'FUNCIONANDO ✅', class: 'text-green-600 font-bold' }
  } else {
    tailwindStatus.value = { text: 'NO FUNCIONANDO ❌', class: 'text-red-600 font-bold' }
  }
  
  // Buscar reglas de Tailwind en las hojas de estilo
  try {
    stylesheets.forEach(sheet => {
      try {
        const rules = Array.from(sheet.cssRules || sheet.rules || [])
        rules.forEach(rule => {
          if (rule.selectorText && (
            rule.selectorText.includes('.bg-') || 
            rule.selectorText.includes('.text-') ||
            rule.selectorText.includes('.p-') ||
            rule.selectorText.includes('.m-')
          )) {
            tailwindRules.value.push(rule.selectorText)
          }
        })
      } catch (e) {
        console.log('No se puede acceder a las reglas de una hoja de estilo (CORS)')
      }
    })
  } catch (e) {
    console.log('Error al analizar hojas de estilo:', e)
  }
})
</script>