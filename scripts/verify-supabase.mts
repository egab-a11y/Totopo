import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvLocal() {
  const envPath = resolve(process.cwd(), ".env.local");

  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separator = trimmed.indexOf("=");

    if (separator === -1) {
      continue;
    }

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const { getSupabaseEnv, hasSupabaseEnv } = await import("../lib/env");

if (!hasSupabaseEnv()) {
  console.error("❌ Faltan variables de entorno de Supabase.");
  process.exit(1);
}

const env = getSupabaseEnv();

console.log("✅ Variables de entorno leídas correctamente");
console.log(`   URL: ${env.url}`);
console.log(
  `   Publishable key: ${env.publishableKey.slice(0, 12)}... (${env.publishableKey.length} caracteres)`
);

const { createClient } = await import("@supabase/supabase-js");
const supabase = createClient(env.url, env.publishableKey);

const { error } = await supabase.from("pacientes").select("id").limit(1);

if (error) {
  if (error.message.includes("Could not find the table")) {
    console.log("⚠️  Conexión OK, pero falta crear la tabla pacientes.");
    console.log("   Ejecuta: supabase/migrations/001_create_pacientes.sql");
  } else {
    console.error("❌ Error al consultar Supabase:", error.message);
    process.exit(1);
  }
} else {
  console.log("✅ Conexión con Supabase verificada (tabla pacientes accesible)");
}
