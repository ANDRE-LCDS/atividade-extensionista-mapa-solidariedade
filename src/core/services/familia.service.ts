import { Injectable } from '@angular/core';
import { Familia } from '../models/familia.model';

@Injectable({ providedIn: 'root' })
export class FamiliaService {
  private storageKey = 'mapa:familias:v1';
  private familias: Familia[] = [];

  constructor() {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      try {
        this.familias = JSON.parse(raw) as Familia[];
      } catch {
        this.familias = [];
      }
    }

    if (!this.familias || this.familias.length === 0) {
      this.familias = [
        {
          id: 1,
          nomeReferencia: 'Maria Silva',
          bairro: 'Jardim Esperança',
          microregiao: 'Norte',
          numeroMembros: 5,
          prioridade: 'alta',
          situacao: 'em_acompanhamento',
          vinculoCras: 'CRAS Norte'
        },
        {
          id: 2,
          nomeReferencia: 'João Souza',
          bairro: 'Vila Nova',
          microregiao: 'Oeste',
          numeroMembros: 3,
          prioridade: 'media',
          situacao: 'aguardando_visita'
        },
        {
          id: 3,
          nomeReferencia: 'Ana Pereira',
          bairro: 'Centro',
          microregiao: 'Central',
          numeroMembros: 4,
          prioridade: 'baixa',
          situacao: 'concluido',
          vinculoCras: 'CRAS Centro'
        }
      ];
      this.save();
    }
  }

  private save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.familias));
    } catch {
    }
  }

  getAll(): Familia[] {
    return this.familias.map(f => ({ ...f }));
  }

  getById(id: number): Familia | undefined {
    return this.familias.find(f => f.id === id);
  }

  add(f: Omit<Familia, 'id'>): Familia {
    const id = this.generateId();
    const fam: Familia = { id, ...f } as Familia;
    this.familias.push(fam);
    this.save();
    return fam;
  }

  update(id: number, data: Partial<Familia>): Familia | undefined {
    const idx = this.familias.findIndex(f => f.id === id);
    if (idx === -1) return undefined;
    this.familias[idx] = { ...this.familias[idx], ...data };
    this.save();
    return this.familias[idx];
  }

  delete(id: number): boolean {
    const idx = this.familias.findIndex(f => f.id === id);
    if (idx === -1) return false;
    this.familias.splice(idx, 1);
    this.save();
    return true;
  }

  private generateId(): number {
    return this.familias.reduce((max, f) => Math.max(max, f.id), 0) + 1;
  }
}
