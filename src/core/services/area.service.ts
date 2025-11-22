import { Injectable } from '@angular/core';
import { Area } from '../models/area.model';

@Injectable({ providedIn: 'root' })
export class AreaService {
  private storageKey = 'mapa:areas:v1';
  private areas: Area[] = [];

  constructor() {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      try {
        this.areas = JSON.parse(raw) as Area[];
      } catch {
        this.areas = [];
      }
    }

    if (!this.areas || this.areas.length === 0) {
      this.areas = [
        {
          id: 1,
          nome: 'Jardim Esperança',
          microregiao: 'Norte',
          familiasAlcancadas: 12,
          familiasIdentificadas: 20,
          parceirosAtuando: ['CRAS Norte']
        },
        {
          id: 2,
          nome: 'Vila Nova',
          microregiao: 'Oeste',
          familiasAlcancadas: 5,
          familiasIdentificadas: 18,
          parceirosAtuando: []
        }
      ];
      this.save();
    }
  }

  private save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.areas));
    } catch {
      // ignore
    }
  }

  getAll(): Area[] {
    return this.areas.map(a => ({ ...a }));
  }

  getById(id: number): Area | undefined {
    return this.areas.find(a => a.id === id);
  }

  add(area: Omit<Area, 'id'>): Area {
    const id = this.generateId();
    const newArea: Area = { id, ...area } as Area;
    this.areas.push(newArea);
    this.save();
    return newArea;
  }

  update(id: number, data: Partial<Area>): Area | undefined {
    const idx = this.areas.findIndex(a => a.id === id);
    if (idx === -1) return undefined;
    this.areas[idx] = { ...this.areas[idx], ...data };
    this.save();
    return this.areas[idx];
  }

  delete(id: number): boolean {
    const idx = this.areas.findIndex(a => a.id === id);
    if (idx === -1) return false;
    this.areas.splice(idx, 1);
    this.save();
    return true;
  }

  private generateId(): number {
    return this.areas.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  }
}
