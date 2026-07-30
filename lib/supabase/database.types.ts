export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type PacienteRow = {
  id: string;
  nombre: string;
  especie: string;
  raza: string | null;
  sexo: string | null;
  estado_reproductivo: string | null;
  edad: string | null;
  peso: string | null;
  origen: string | null;
  tutor: string | null;
  telefono: string | null;
  alergias: string | null;
  created_at: string;
};

export type PacienteInsert = Omit<PacienteRow, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export type PacienteUpdate = Partial<PacienteInsert>;

export type Database = {
  public: {
    Tables: {
      pacientes: {
        Row: PacienteRow;
        Insert: PacienteInsert;
        Update: PacienteUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
