<script setup>
import { ref } from "vue";
import { pacientes, doctores } from "@/data/data";
import "@/styles.css";

const doctorsBySpeciality = ref([]);

const onSortByExperience = () => {
  const medicalSpecialities = [
    ...new Set(doctores.map((doctor) => doctor.especialidad)),
  ];

  doctorsBySpeciality.value = medicalSpecialities.map((speciality) => ({
    speciality,
    doctors: doctores
      .filter((doctor) => doctor.especialidad === speciality)
      .sort(
        (doctor, nextdoctor) => nextdoctor.experiencia - doctor.experiencia
      ),
  }));
};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Encontrar Mayor Experiencia</h2>
    </div>
    <div class="card-element-content-main-title" id="cardContent">
      <p>4. Encontrar doctores con mayor experiencia por especialidad</p>
      <div v-for="doctor in doctores">
        <li>
          {{ doctor.nombre }} con {{ doctor.experiencia }} años de experiencia
        </li>
      </div>
      <button class="button-generic" @click="onSortByExperience">
        Encontrar
      </button>

      <div v-if="!doctorsBySpeciality.length">
        <p>No hay orden para mostrar</p>
      </div>

      <div v-else>
        <p>Doctores ordenados por categoria y experiencia</p>
        <div v-for="category in doctorsBySpeciality" :key="category.speciality">
          <h3>{{ category.speciality }}</h3>
          <ul>
            <li v-for="doctor in category.doctors" :key="doctor.nombre">
              {{ doctor.nombre }} ({{ doctor.experiencia }} años)
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
