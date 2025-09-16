<script setup>
import { ref } from "vue";
import { pacientes, doctores } from "@/data/data";
import "@/styles.css";

// let statisticsPerDoctor = [structuredClone(statisticsPerDoctorFromData)];
let statisticsPerDoctor = [0, 0, 0, 0, 0];
let assignedDoctors = ref([]);

const sortByExperience = () => {};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Ordenar por experiencia</h2>
    </div>
    <div class="card-element-content-main-title" id="cardContent">
      <p>4. Encontrar doctores con mayor experiencia por especialidad</p>
      <button class="button-generic" @click="sortByExperience">
        Encontrar
      </button>
    </div>
  </div>
</template>
