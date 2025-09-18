<script setup>
import { pacientes, doctores } from "@/data/data";
import { ref } from "vue";
import "@/styles.css";

let sortedPatients = ref([]);

const getPriorityValue = (priority) => {
  switch (priority) {
    case "baja":
      return 1;
    case "media":
      return 2;
    case "alta":
      return 3;
    case "critica":
      return 4;
    default:
      return 0;
  }
};

const onSortPatientsByPriority = () => {
  sortedPatients.value = pacientes.map((paciente) => {
    if (paciente.edad > 60 && getPriorityValue(paciente.prioridad) >= 3) {
      return { ...paciente, prioridad: "critica" };
    } else {
      return paciente;
    }
  });
  sortedPatients.value.sort(
    (sortedPatient, sortedNextPatient) =>
      getPriorityValue(sortedNextPatient.prioridad) -
      getPriorityValue(sortedPatient.prioridad)
  );
};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Priorizar Pacientes</h2>
    </div>
    <div class="card-element-content-main-title">
      <p>
        2. Priorizar pacientes según urgencia y edad (alta prioridad + edad > 60
        = crítico)
      </p>
      <p>Pacientes:</p>
      <li v-for="paciente in pacientes">
        {{
          `Nombre: ${paciente.nombre}, prioridad:
        ${paciente.prioridad}, edad: ${paciente.edad}`
        }}
      </li>
      <button class="button-generic" @click="onSortPatientsByPriority">
        Ordenar
      </button>
      <p v-if="sortedPatients?.length == 0">No hay orden todavia</p>
      <li v-else v-for="patient in sortedPatients">
        {{
          `Nombre: ${patient.nombre}, prioridad:
        ${patient.prioridad}, edad: ${patient.edad}`
        }}
      </li>
    </div>
  </div>
</template>
