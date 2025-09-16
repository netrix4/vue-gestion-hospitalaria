export const doctores = [
  {
    id: 1,
    nombre: "Dr. Pérez",
    especialidad: "Cardiología",
    disponible: true,
    experiencia: 15,
  },
  {
    id: 2,
    nombre: "Dra. González",
    especialidad: "Pediatría",
    disponible: true,
    experiencia: 8,
  },
  {
    id: 3,
    nombre: "Dr. Martínez",
    especialidad: "Cardiología",
    disponible: false,
    experiencia: 20,
  },
  {
    id: 4,
    nombre: "Dra. López",
    especialidad: "Neurología",
    disponible: true,
    experiencia: 12,
  },
  {
    id: 5,
    nombre: "Dr. Ruiz",
    especialidad: "Pediatría",
    disponible: true,
    experiencia: 6,
  },
];

export const pacientes = [
  {
    id: 1,
    nombre: "Juan Pérez",
    edad: 45,
    especialidadRequerida: "Cardiología",
    prioridad: "alta",
  },
  {
    id: 2,
    nombre: "María García",
    edad: 8,
    especialidadRequerida: "Pediatría",
    prioridad: "media",
  },
  {
    id: 3,
    nombre: "Carlos Ruiz",
    edad: 62,
    especialidadRequerida: "Neurología",
    prioridad: "alta",
  },
  {
    id: 4,
    nombre: "Ana López",
    edad: 35,
    especialidadRequerida: "Cardiología",
    prioridad: "baja",
  },
  {
    id: 5,
    nombre: "Pedro Martín",
    edad: 12,
    especialidadRequerida: "Pediatría",
    prioridad: "alta",
  },
];

export const citas = [
  {
    id: 1,
    pacienteId: 1,
    doctorId: 1,
    fecha: "2025-09-15",
    hora: "10:00",
    estado: "confirmada",
  },
  {
    id: 2,
    pacienteId: 2,
    doctorId: 2,
    fecha: "2025-09-15",
    hora: "11:00",
    estado: "pendiente",
  },
];

export const statisticsPerDoctorFromData = [
  {
    doctorName: "Dr. Pérez",
    numberOfPatientsAssigned: 0,
    especialidad: "Cardiología",
  },
  {
    doctorName: "Dra. González",
    numberOfPatientsAssigned: 0,
    especialidad: "Pediatría",
  },
  {
    doctorName: "Dr. Martínez",
    numberOfPatientsAssigned: 0,
    especialidad: "Cardiología",
  },
  {
    doctorName: "Dra. López",
    numberOfPatientsAssigned: 0,
    especialidad: "Neurología",
  },
  {
    doctorName: "Dr. Ruiz",
    numberOfPatientsAssigned: 0,
    especialidad: "Pediatría",
  },
];
