<script setup>
import { pacientes, doctores } from "@/data/data";
import { ref } from "vue";
import "@/styles.css";

let assignedDoctors = ref([]);

const onAssignDoctorsToPatients = () => {
  pacientes.forEach((paciente) => {
    let doctoresApropiados = doctores.filter(
      (doctor) => paciente.especialidadRequerida === doctor.especialidad
    );
    assignedDoctors.value.push({
      paciente,
      posiblesDoctores: doctoresApropiados,
    });
  });
};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Asignar Doctor a Paciente</h2>
    </div>
    <div class="card-element-content-main-title">
      <p>
        1.- Asignar doctores a pacientes segun especialidad y disponibilidad
      </p>
      <p>Pacientes pendientes:</p>
      <li v-for="paciente in pacientes" :key="`${paciente.id}`">
        {{
          `${paciente.nombre}  necesita un: ${paciente.especialidadRequerida}`
        }}
      </li>
      <button
        class="button-generic"
        id="compile"
        @click="onAssignDoctorsToPatients"
      >
        Asignar
      </button>
      <p v-if="assignedDoctors?.length == 0">No hay doctores asignados</p>
      <li v-else v-for="doctorToPatient in assignedDoctors">
        {{
          `${doctorToPatient.paciente.nombre} doctor-> ${doctorToPatient.posiblesDoctores[0].nombre}`
        }}
      </li>
    </div>
  </div>
</template>
