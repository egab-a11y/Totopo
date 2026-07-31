"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { listPacientes, createPaciente, deletePaciente } from "@/lib/pacientes";
type Paciente = {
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
};

const pacienteVacio = {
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

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [formulario, setFormulario] = useState(pacienteVacio);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [cargado, setCargado] = useState(false);
  const supabase = useMemo(() => createClient(), []);
  useEffect(() => {
    async function cargarPacientes() {
      try {
        const datos = await listPacientes(supabase);
        setPacientes(datos);
      } catch (error) {
        console.error(error);
        alert("No fue posible cargar los pacientes.");
      } finally {
        setCargado(true);
      }
    }
  
    cargarPacientes();
  }, [supabase]);


  const pacientesFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) return pacientes;

    return pacientes.filter((paciente) =>
      [
        paciente.nombre,
        paciente.especie,
        paciente.raza,
        paciente.tutor,
        paciente.telefono,
      ].some((dato) => dato.toLowerCase().includes(texto))
    );
  }, [busqueda, pacientes]);

  function actualizarCampo(campo: keyof typeof formulario, valor: string) {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  async function guardarPaciente(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
  
    if (!formulario.nombre.trim()) {
      alert("Escribe el nombre del paciente.");
      return;
    }
  
    try {
      const nuevoPaciente = await createPaciente(supabase, formulario);
      setPacientes((anteriores) => [nuevoPaciente, ...anteriores]);
      setFormulario(pacienteVacio);
      setMostrarFormulario(false);
    } catch (error) {
      console.error(error);
      alert("No fue posible guardar el paciente.");
    }
  }

  async function eliminarPaciente(id: string, nombre: string) {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar el expediente de ${nombre}?`
    );
  
    if (!confirmar) return;
  
    try {
      await deletePaciente(supabase, id);
      setPacientes((anteriores) =>
        anteriores.filter((paciente) => paciente.id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("No fue posible eliminar el paciente.");
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f7f7",
        padding: "24px",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#1f2933",
      }}
    >
      <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
        <a
          href="/"
          style={{
            display: "inline-block",
            marginBottom: "18px",
            color: "#315c63",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ← Volver al menú
        </a>

        <header
          style={{
            background: "white",
            borderRadius: "18px",
            padding: "24px",
            marginBottom: "20px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h1 style={{ margin: 0, fontSize: "32px" }}>🐾 Pacientes</h1>
              <p style={{ marginBottom: 0, color: "#64727a" }}>
                Expedientes registrados: {pacientes.length}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMostrarFormulario((anterior) => !anterior)}
              style={{
                border: "none",
                borderRadius: "12px",
                padding: "14px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                background: "#315c63",
                color: "white",
              }}
            >
              {mostrarFormulario ? "Cancelar" : "＋ Nuevo paciente"}
            </button>
          </div>
        </header>

        {mostrarFormulario && (
          <form
            onSubmit={guardarPaciente}
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "24px",
              marginBottom: "20px",
              boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Nuevo expediente</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "16px",
              }}
            >
              <Campo
                etiqueta="Nombre del paciente *"
                valor={formulario.nombre}
                alCambiar={(valor) => actualizarCampo("nombre", valor)}
              />

              <Selector
                etiqueta="Especie"
                valor={formulario.especie}
                opciones={["Perro", "Gato", "Otra"]}
                alCambiar={(valor) => actualizarCampo("especie", valor)}
              />

              <Campo
                etiqueta="Raza"
                valor={formulario.raza}
                alCambiar={(valor) => actualizarCampo("raza", valor)}
              />

              <Selector
                etiqueta="Sexo"
                valor={formulario.sexo}
                opciones={["Macho", "Hembra", "No determinado"]}
                alCambiar={(valor) => actualizarCampo("sexo", valor)}
              />

              <Selector
                etiqueta="Estado reproductivo"
                valor={formulario.estadoReproductivo}
                opciones={[
                  "Entero",
                  "Esterilizado",
                  "Castrado",
                  "No determinado",
                ]}
                alCambiar={(valor) =>
                  actualizarCampo("estadoReproductivo", valor)
                }
              />

              <Campo
                etiqueta="Edad"
                valor={formulario.edad}
                ejemplo="Ej. 8 años"
                alCambiar={(valor) => actualizarCampo("edad", valor)}
              />

              <Campo
                etiqueta="Peso en kg"
                valor={formulario.peso}
                ejemplo="Ej. 12.5"
                tipo="number"
                alCambiar={(valor) => actualizarCampo("peso", valor)}
              />

              <Selector
                etiqueta="Origen"
                valor={formulario.origen}
                opciones={[
                  "Con tutor",
                  "Refugio",
                  "Rescatado",
                  "Hospitalizado",
                ]}
                alCambiar={(valor) => actualizarCampo("origen", valor)}
              />

              <Campo
                etiqueta="Nombre del tutor"
                valor={formulario.tutor}
                alCambiar={(valor) => actualizarCampo("tutor", valor)}
              />

              <Campo
                etiqueta="Teléfono"
                valor={formulario.telefono}
                alCambiar={(valor) => actualizarCampo("telefono", valor)}
              />
            </div>

            <label
              style={{
                display: "block",
                marginTop: "16px",
                fontWeight: "bold",
              }}
            >
              Alergias o alertas importantes
              <textarea
                value={formulario.alergias}
                onChange={(evento) =>
                  actualizarCampo("alergias", evento.target.value)
                }
                placeholder="Escribe alergias, enfermedades importantes o alertas clínicas."
                rows={3}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  marginTop: "7px",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #bdc8cc",
                  fontSize: "16px",
                  resize: "vertical",
                }}
              />
            </label>

            <button
              type="submit"
              style={{
                marginTop: "20px",
                border: "none",
                borderRadius: "12px",
                padding: "14px 24px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                background: "#357a55",
                color: "white",
              }}
            >
              💾 Guardar paciente
            </button>
          </form>
        )}

        <section
          style={{
            background: "white",
            borderRadius: "18px",
            padding: "24px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
          }}
        >
          <input
            type="search"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="🔍 Buscar por paciente, raza, tutor o teléfono"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #bdc8cc",
              fontSize: "16px",
              marginBottom: "18px",
            }}
          />

          {pacientesFiltrados.length === 0 ? (
            <div
              style={{
                padding: "35px",
                textAlign: "center",
                color: "#718087",
                border: "2px dashed #d6dfe2",
                borderRadius: "14px",
              }}
            >
              {pacientes.length === 0
                ? "Todavía no hay pacientes registrados."
                : "No se encontraron coincidencias."}
            </div>
          ) : (
            <div style={{ display: "grid", gap: "14px" }}>
              {pacientesFiltrados.map((paciente) => (
                <article
                  key={paciente.id}
                  style={{
                    border: "1px solid #dce4e6",
                    borderRadius: "14px",
                    padding: "18px",
                    background: "#fbfdfd",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <h3 style={{ margin: "0 0 7px", fontSize: "22px" }}>
                        {paciente.especie === "Gato" ? "🐱" : "🐶"}{" "}
                        {paciente.nombre}
                      </h3>

                      <div style={{ color: "#526269", lineHeight: 1.6 }}>
                        {paciente.especie} · {paciente.raza || "Sin raza"} ·{" "}
                        {paciente.sexo} · {paciente.estadoReproductivo}
                        <br />
                        Edad: {paciente.edad || "No registrada"} · Peso:{" "}
                        {paciente.peso
                          ? `${paciente.peso} kg`
                          : "No registrado"}
                        <br />
                        Origen: {paciente.origen}
                        <br />
                        Tutor: {paciente.tutor || "Sin tutor registrado"}
                        {paciente.telefono
                          ? ` · Tel. ${paciente.telefono}`
                          : ""}
                      </div>

                      {paciente.alergias && (
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderRadius: "9px",
                            background: "#fff0f0",
                            color: "#9c2929",
                            fontWeight: "bold",
                          }}
                        >
                          ⚠️ {paciente.alergias}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        eliminarPaciente(paciente.id, paciente.nombre)
                      }
                      style={{
                        alignSelf: "flex-start",
                        border: "1px solid #d7a6a6",
                        background: "white",
                        color: "#a43838",
                        borderRadius: "9px",
                        padding: "9px 12px",
                        cursor: "pointer",
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

type CampoProps = {
  etiqueta: string;
  valor: string;
  ejemplo?: string;
  tipo?: string;
  alCambiar: (valor: string) => void;
};

function Campo({
  etiqueta,
  valor,
  ejemplo = "",
  tipo = "text",
  alCambiar,
}: CampoProps) {
  return (
    <label style={{ fontWeight: "bold" }}>
      {etiqueta}
      <input
        type={tipo}
        value={valor}
        placeholder={ejemplo}
        onChange={(evento) => alCambiar(evento.target.value)}
        step={tipo === "number" ? "0.01" : undefined}
        style={{
          width: "100%",
          boxSizing: "border-box",
          marginTop: "7px",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #bdc8cc",
          fontSize: "16px",
        }}
      />
    </label>
  );
}

type SelectorProps = {
  etiqueta: string;
  valor: string;
  opciones: string[];
  alCambiar: (valor: string) => void;
};

function Selector({
  etiqueta,
  valor,
  opciones,
  alCambiar,
}: SelectorProps) {
  return (
    <label style={{ fontWeight: "bold" }}>
      {etiqueta}
      <select
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          marginTop: "7px",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #bdc8cc",
          fontSize: "16px",
          background: "white",
        }}
      >
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {opcion}
          </option>
        ))}
      </select>
    </label>
  );
}