<script setup>
import "./styles.css";
import AssginDoctorToPatients from "./components/AssginDoctorToPatients.vue";
import PrioritizePatients from "./components/PrioritizePatients.vue";
import GenerateReport from "./components/GenerateReport.vue";
import Blank from "./components/Blank.vue";
import FindBestDoctor from "./components/FindBestDoctor.vue";
</script>

<template>
  <div class="main-container">
    <div class="card-element-wrapper">
      <div class="card-element-header">
        <h2>Gestion Hospitalaria</h2>
      </div>
      <div class="card-page-header-content" id="cardContent">
        <p>Este es sistema de gestion hospitalaria para pacientes y medicos.</p>
      </div>
    </div>
    <div class="card-users-wrapper">
      <AssginDoctorToPatients />
      <PrioritizePatients />
    </div>
    <GenerateReport />
    <div class="card-users-wrapper">
      <FindBestDoctor />
    </div>
  </div>
</template>
