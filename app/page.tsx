"use client";

import { FormEvent, useState } from "react";

type Paciente = {
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  edad: string;
  peso: string;
  tutor: string;
  telefono: string;
};

const pacienteVacio: Paciente = {
  nombre: "",
  especie: "",
  raza: "",
  sexo: "",
  edad: "",
  peso: "",
  tutor: "",
  telefono: "",
};

export default function Home() {
  const [pantalla, setPantalla] = useState<
    "inicio" | "pacientes" | "nuevoPaciente"
  >("inicio");

  const [paciente, setPaciente] = useState<Paciente>(pacienteVacio);
  const [pacientes, setPacientes] = useState<Paciente[]>([]);

  const opciones = [
    "🩺 Consulta",
    "📋 Pacientes",
    "💉 Cirugía",
    "🏥 Hospitalización",
    "⚡ Electroacupuntura",
    "📅 Agenda",
  ];

  function guardarPaciente(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!paciente.nombre.trim() || !paciente.especie.trim()) {
      alert("Escribe por lo menos el nombre y la especie del paciente.");
      return;
    }

    setPacientes((listaActual) => [...listaActual, paciente]);
    setPaciente(pacienteVacio);
    setPantalla("pacientes");
  }

  const estiloPagina = {
    minHeight: "100vh",
    background: "#f5f7f8",
    fontFamily: "Arial, sans-serif",
    padding: "40px 20px",
  };

  const estiloBoton = {
    padding: "14px 20px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    background: "white",
    cursor: "pointer",
    fontSize: "16px",
  };

  const estiloCampo = {
    width: "100%",
    padding: "12px",
    marginTop: "6px",
    borderRadius: "8px",
    border: "1px solid #c8d0d6",
    fontSize: "16px",
    boxSizing: "border-box" as const,
  };

  if (pantalla === "nuevoPaciente") {
    return (
      <main style={estiloPagina}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <button
            onClick={() => setPantalla("pacientes")}
            style={estiloBoton}
          >
            ← Regresar
          </button>

          <h1 style={{ marginTop: "30px" }}>🐾 Nuevo paciente</h1>
          <p>Registra los datos básicos del expediente.</p>

          <form
            onSubmit={guardarPaciente}
            style={{
              marginTop: "28px",
              padding: "24px",
              background: "white",
              borderRadius: "16px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "18px",
            }}
          >
            <label>
              Nombre *
              <input
                value={paciente.nombre}
                onChange={(e) =>
                  setPaciente({ ...paciente, nombre: e.target.value })
                }
                style={estiloCampo}
              />
            </label>

            <label>
              Especie *
              <select
                value={paciente.especie}
                onChange={(e) =>
                  setPaciente({ ...paciente, especie: e.target.value })
                }
                style={estiloCampo}
              >
                <option value="">Seleccionar</option>
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
                <option value="Otra">Otra</option>
              </select>
            </label>

            <label>
              Raza
              <input
                value={paciente.raza}
                onChange={(e) =>
                  setPaciente({ ...paciente, raza: e.target.value })
                }
                style={estiloCampo}
              />
            </label>

            <label>
              Sexo
              <select
                value={paciente.sexo}
                onChange={(e) =>
                  setPaciente({ ...paciente, sexo: e.target.value })
                }
                style={estiloCampo}
              >
                <option value="">Seleccionar</option>
                <option value="Macho">Macho</option>
                <option value="Hembra">Hembra</option>
                <option value="Macho esterilizado">Macho esterilizado</option>
                <option value="Hembra esterilizada">
                  Hembra esterilizada
                </option>
              </select>
            </label>

            <label>
              Edad
              <input
                value={paciente.edad}
                onChange={(e) =>
                  setPaciente({ ...paciente, edad: e.target.value })
                }
                placeholder="Ejemplo: 8 años"
                style={estiloCampo}
              />
            </label>

            <label>
              Peso en kg
              <input
                type="number"
                min="0"
                step="0.01"
                value={paciente.peso}
                onChange={(e) =>
                  setPaciente({ ...paciente, peso: e.target.value })
                }
                style={estiloCampo}
              />
            </label>

            <label>
              Tutor o responsable
              <input
                value={paciente.tutor}
                onChange={(e) =>
                  setPaciente({ ...paciente, tutor: e.target.value })
                }
                style={estiloCampo}
              />
            </label>

            <label>
              Teléfono
              <input
                type="tel"
                value={paciente.telefono}
                onChange={(e) =>
                  setPaciente({ ...paciente, telefono: e.target.value })
                }
                style={estiloCampo}
              />
            </label>

            <button
              type="submit"
              style={{
                gridColumn: "1 / -1",
                padding: "16px",
                border: "none",
                borderRadius: "10px",
                background: "#1f6f78",
                color: "white",
                fontSize: "17px",
                cursor: "pointer",
              }}
            >
              Guardar paciente
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (pantalla === "pacientes") {
    return (
      <main style={estiloPagina}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <button onClick={() => setPantalla("inicio")} style={estiloBoton}>
            ← Regresar
          </button>

          <h1 style={{ marginTop: "30px" }}>📋 Pacientes</h1>
          <p>Consulta y administra los expedientes.</p>

          <button
            onClick={() => setPantalla("nuevoPaciente")}
            style={{
              marginTop: "20px",
              padding: "16px 22px",
              borderRadius: "12px",
              border: "none",
              background: "#1f6f78",
              color: "white",
              cursor: "pointer",
              fontSize: "17px",
            }}
          >
            + Nuevo paciente
          </button>

          <div style={{ marginTop: "30px" }}>
            {pacientes.length === 0 ? (
              <p>Aún no hay pacientes registrados.</p>
            ) : (
              pacientes.map((registro, indice) => (
                <div
                  key={`${registro.nombre}-${indice}`}
                  style={{
                    background: "white",
                    padding: "18px",
                    marginBottom: "12px",
                    borderRadius: "12px",
                    border: "1px solid #dce2e6",
                  }}
                >
                  <strong>{registro.nombre}</strong>
                  <p style={{ margin: "6px 0 0" }}>
                    {registro.especie}
                    {registro.raza ? ` · ${registro.raza}` : ""}
                    {registro.peso ? ` · ${registro.peso} kg` : ""}
                  </p>
                  {registro.tutor && (
                    <p style={{ margin: "6px 0 0" }}>
                      Tutor: {registro.tutor}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={estiloPagina}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "8px" }}>🐾 VetOR</h1>

        <p style={{ fontSize: "18px", marginBottom: "32px" }}>
          Sistema Inteligente para Medicina Veterinaria
        </p>

        <h2 style={{ marginBottom: "20px" }}>¿Qué deseas hacer hoy?</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "15px",
          }}
        >
          {opciones.map((opcion) => (
            <button
              key={opcion}
              onClick={() => {
                if (opcion === "📋 Pacientes") {
                  setPantalla("pacientes");
                }
              }}
              style={{
                padding: "22px",
                fontSize: "18px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                background: "white",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {opcion}
            </button>
          ))}
        </div>

        <p style={{ marginTop: "40px", fontSize: "14px" }}>
          Proyecto Totopo · VetOR versión 0.1
        </p>
      </div>
    </main>
  );
}