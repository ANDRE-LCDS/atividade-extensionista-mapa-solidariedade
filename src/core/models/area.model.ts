// src/app/core/models/area.model.ts
export interface Area {
  id: number;
  nome: string;
  microregiao: string;
  familiasAlcancadas: number;
  familiasIdentificadas: number;
  parceirosAtuando: string[]; // CRAS, assistência, etc.
}
