<script setup>
import { ref } from "vue";
import { citas, doctores, pacientes } from "@/data/data";
import "@/styles.css";

const averageTimesPerSpeciality = ref([]);

const getPatientById = (patientId) =>
  pacientes.filter((patient) => patient.id === patientId);

const getWaitingTime = (appointmentTime, appAttendingTime) => {
  const appointmentTimeArr = appointmentTime
    .split(":", 2)
    .map((timeSegment) => parseInt(timeSegment));
  const appAttendingTimeArr = appAttendingTime
    .split(":", 2)
    .map((timeSegment) => parseInt(timeSegment));

  const hoursDifference = appAttendingTimeArr[0] - appointmentTimeArr[0];
  const minutesDifference = appAttendingTimeArr[1] - appointmentTimeArr[1];

  const waitingTime = [hoursDifference, minutesDifference];
  const diffString = `Tiempo de espera: ${waitingTime[0]} horas con ${waitingTime[1]} minutos`;

  return waitingTime;
};

const calculateAverageWaitingTimes = (appointmentsBySpeciality) => {
  const waitingTimesPerSpecility = appointmentsBySpeciality.map(
    (appointment) => {
      if (appointment?.horaDeAtencion) {
        return getWaitingTime(appointment.hora, appointment.horaDeAtencion);
      } else {
        console.log("La cita no cuenta con la informacion necesaria");
        return [0, 0];
      }
    }
  );

  const totalPerSpeciality = waitingTimesPerSpecility.reduce(
    (acumulator, current) => {
      acumulator[0] += current[0];
      acumulator[1] += current[1];
      return acumulator;
    }
  );
  const averageTotal =
    (totalPerSpeciality[0] * 60 + totalPerSpeciality[1]) /
    waitingTimesPerSpecility.length;

  return {
    averageTotal,
    totalWaitingTime: `${totalPerSpeciality[0]} horas con ${totalPerSpeciality[1]} minutos`,
  };
};

const onCalculateAverageTime = () => {
  const specialities = [
    ...new Set(doctores.map((doctor) => doctor.especialidad)),
  ];

  averageTimesPerSpeciality.value = specialities.map((speciality) => {
    const calculatedWaitingTimes = calculateAverageWaitingTimes(
      citas.filter(
        (appointment) =>
          getPatientById(appointment.pacienteId)[0].especialidadRequerida ===
          speciality
      )
    );
    return {
      speciality,
      averageWaitingTime: calculatedWaitingTimes.averageTotal,
      totalWaitingTime: calculatedWaitingTimes.totalWaitingTime,
    };
  });
  // averageTimesPerSpeciality.value.forEach((av) =>
  //   console.log("Total: ", av.averageWaitingTime)
  // );
};
</script>

<template>
  <div class="card-element-wrapper">
    <div class="card-element-header">
      <h2>Calcular Tiempo Promedio</h2>
    </div>
    <div class="card-element-content-main-title" id="cardContent">
      <p>5. Calcular tiempo promedio de espera por especialidad</p>
      <p>Presiona para generar</p>
      <button class="button-generic" @click="onCalculateAverageTime">
        Calcular
      </button>
      <div>
        <div v-if="!averageTimesPerSpeciality.length">
          <p>No se ha calculado todavía</p>
        </div>
        <div v-else>
          <div v-for="spcecialityTime in averageTimesPerSpeciality">
            <p>{{ spcecialityTime.speciality }}</p>
            <li>
              {{ spcecialityTime.averageWaitingTime }}μ
              {{ spcecialityTime.totalWaitingTime }} Σ
            </li>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
