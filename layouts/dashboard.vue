<template>
  <div class="dashboard-wrapper">
    <!-- Sección de Resúmenes y Métricas -->
    <section class="dashboard-header">
      <h1>Dashboard Principal</h1>
      <NuxtPage />
      <div class="dashboard-cards">
        <DashboardCard title="Acciones del Día" value="120" />
        <DashboardCard title="Técnicos Activos" value="10" />
        <DashboardCard title="Fotos Subidas" value="50" />
      </div>
    </section>

    <!-- Gráficos, Tablas, etc. -->
    <section class="dashboard-content">
      <!-- Aquí podrías incluir gráficos, tablas, etc. -->
    </section>
  </div>
</template>

<script setup>
import DashboardCard from '~/components/DashboardCard.vue'
</script>

<style scoped>
.dashboard-wrapper {
  padding: 20px;
}

.dashboard-header {
  display: flex;
  flex-direction: column;
}

.dashboard-cards {
  display: flex;
  gap: 20px;
}

.dashboard-content {
  margin-top: 40px;
}
</style>
