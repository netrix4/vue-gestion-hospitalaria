<script setup>
import { ref } from "vue";
import Plotly from "plotly.js-dist-min";
import { pacientes, doctores } from "@/data/data";
import "@/styles.css";

// let statisticsPerDoctor = [structuredClone(statisticsPerDoctorFromData)];
// let statisticsPerDoctor = [0, 0, 0, 0, 0];
let statisticsPerDoctor = new Array(5).fill(0);
let assignedDoctors = ref([]);

const assignDoctorsToPatients = () => {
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
const generateStatistics = () => {
  assignedDoctors.value.forEach((patientWithDoctors) => {
    patientWithDoctors.posiblesDoctores.forEach((doctor) => {
      switch (doctor.nombre) {
        case "Dr. Pérez":
          statisticsPerDoctor[0] += 1;
        case "Dra. González":
          statisticsPerDoctor[1] += 1;
        case "Dr. Martínez":
          statisticsPerDoctor[2] += 1;
        case "Dra. López":
          statisticsPerDoctor[3] += 1;
        case "Dr. Ruiz":
          statisticsPerDoctor[4] += 1;

        default:
          console.log(new Error("Algo salio mal contadon estadisticas"));
        // break;
      }
    });
  });
};

const onGenerateReport = () => {
  assignDoctorsToPatients();
  generateStatistics();
  const data = [
    {
      y: statisticsPerDoctor,
      x: [
        "Dr. Pérez",
        "Dra. González",
        "Dr. Martínez",
        "Dra. López",
        "Dr. Ruiz",
      ],
    },
  ];
  const layout = {
    title: { text: "Statistics per patient assigned to Doctor" },
    yaxis: { title: { text: "Number of patients" } },
    xaxis: { title: { text: "Doctors" } },
    width: 500,
    height: 350,
  };
  //   Plotly.newPlot("myDiv", data, layout);
  Plotly.downloadImage({ data, layout }, { format: "png" });
};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Generar Reporte</h2>
    </div>
    <div class="card-element-content-main-title" id="cardContent">
      <p>3. Generar reporte de carga de trabajo por especialidad</p>
      <p>Presiona para generar</p>
      <button class="button-generic" @click="onGenerateReport">Generar</button>
      <div id="myDiv"></div>
    </div>
  </div>
</template>
