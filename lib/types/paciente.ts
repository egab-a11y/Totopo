export type Paciente = {
  id: string;
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  estadoReproductivo: string;
  edad: string;
  peso: string;
  origen: string;
  tutor: string;
  telefono: string;
  alergias: string;
  createdAt?: string;
};

export type NuevoPaciente = Omit<Paciente, "id" | "createdAt">;

export const pacienteVacio: NuevoPaciente = {
  nombre: "",
  especie: "Perro",
  raza: "",
  sexo: "Macho",
  estadoReproductivo: "Entero",
  edad: "",
  peso: "",
  origen: "Con tutor",
  tutor: "",
  telefono: "",
  alergias: "",
};
