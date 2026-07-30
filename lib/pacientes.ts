import type { SupabaseClient } from "@supabase/supabase-js";

import type { NuevoPaciente, Paciente } from "@/lib/types/paciente";
import type { Database, PacienteInsert, PacienteRow } from "@/lib/supabase/database.types";

type Supabase = SupabaseClient<Database>;

function mapRowToPaciente(row: PacienteRow): Paciente {
  return {
    id: row.id,
    nombre: row.nombre,
    especie: row.especie,
    raza: row.raza ?? "",
    sexo: row.sexo ?? "",
    estadoReproductivo: row.estado_reproductivo ?? "",
    edad: row.edad ?? "",
    peso: row.peso ?? "",
    origen: row.origen ?? "",
    tutor: row.tutor ?? "",
    telefono: row.telefono ?? "",
    alergias: row.alergias ?? "",
    createdAt: row.created_at,
  };
}

function mapPacienteToInsert(paciente: NuevoPaciente): PacienteInsert {
  return {
    nombre: paciente.nombre.trim(),
    especie: paciente.especie,
    raza: paciente.raza || null,
    sexo: paciente.sexo || null,
    estado_reproductivo: paciente.estadoReproductivo || null,
    edad: paciente.edad || null,
    peso: paciente.peso || null,
    origen: paciente.origen || null,
    tutor: paciente.tutor || null,
    telefono: paciente.telefono || null,
    alergias: paciente.alergias || null,
  };
}

export async function listPacientes(supabase: Supabase) {
  const { data, error } = await supabase
    .from("pacientes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`No se pudieron cargar los pacientes: ${error.message}`);
  }

  return (data ?? []).map(mapRowToPaciente);
}

export async function createPaciente(
  supabase: Supabase,
  paciente: NuevoPaciente
) {
  const { data, error } = await supabase
    .from("pacientes")
    .insert(mapPacienteToInsert(paciente))
    .select("*")
    .single();

  if (error) {
    throw new Error(`No se pudo guardar el paciente: ${error.message}`);
  }

  return mapRowToPaciente(data);
}

export async function deletePaciente(supabase: Supabase, id: string) {
  const { error } = await supabase.from("pacientes").delete().eq("id", id);

  if (error) {
    throw new Error(`No se pudo eliminar el paciente: ${error.message}`);
  }
}

export async function searchPacientes(supabase: Supabase, query: string) {
  const term = query.trim();

  if (!term) {
    return listPacientes(supabase);
  }

  const { data, error } = await supabase
    .from("pacientes")
    .select("*")
    .or(
      [
        `nombre.ilike.%${term}%`,
        `especie.ilike.%${term}%`,
        `raza.ilike.%${term}%`,
        `tutor.ilike.%${term}%`,
        `telefono.ilike.%${term}%`,
      ].join(",")
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`No se pudo buscar pacientes: ${error.message}`);
  }

  return (data ?? []).map(mapRowToPaciente);
}
