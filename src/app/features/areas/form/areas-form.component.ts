import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AreaService } from '../../../../core/services/area.service';
import { Area } from '../../../../core/models/area.model';

@Component({
  standalone: true,
  selector: 'app-areas-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './areas-form.component.html',
  styleUrls: ['./areas-form.component.scss']
})
export class AreasFormComponent {
  form: Partial<Area> = this._criarForm();
  editingId: number | null = null;
  parceirosText = '';

  constructor(private _areaService: AreaService, private _route: ActivatedRoute, private _router: Router) {
    this._route.queryParams.subscribe(p => {
      const id = p['id'] ? Number(p['id']) : null;
      if (id) this._carregarParaEdicao(id);
    });
  }

  private _criarForm(): Partial<Area> {
    return {
      nome: '',
      microregiao: '',
      familiasAlcancadas: 0,
      familiasIdentificadas: 0,
      parceirosAtuando: []
    };
  }

  private _carregarParaEdicao(id: number) {
    const a = this._areaService.getById(id);
    if (!a) return;
    this.editingId = id;
    this.form = { ...a };
    this.parceirosText = (a.parceirosAtuando || []).join(', ');
  }

  salvar() {
    if (!this.form.nome) return;
    const parceiros = this.parceirosText
      ? this.parceirosText.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    if (this.editingId) {
      this._areaService.update(this.editingId, { ...this.form, parceirosAtuando: parceiros } as Partial<Area>);
    } else {
      const item: Omit<Area, 'id'> = {
        nome: this.form.nome || '',
        microregiao: this.form.microregiao || '',
        familiasAlcancadas: this.form.familiasAlcancadas || 0,
        familiasIdentificadas: this.form.familiasIdentificadas || 0,
        parceirosAtuando: parceiros
      };
      this._areaService.add(item);
    }
    this._router.navigate(['/areas/list']);
  }

  cancelar() {
    this._router.navigate(['/areas/list']);
  }
}
