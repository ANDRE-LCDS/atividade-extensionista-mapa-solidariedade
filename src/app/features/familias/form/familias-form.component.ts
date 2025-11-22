import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FamiliaService } from '../../../../core/services/familia.service';
import { AreaService } from '../../../../core/services/area.service';
import { Area } from '../../../../core/models/area.model';
import { Familia } from '../../../../core/models/familia.model';

@Component({
  standalone: true,
  selector: 'app-familias-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './familias-form.component.html',
  styleUrls: ['./familias-form.component.scss']
})
export class FamiliasFormComponent {
  form: Partial<Familia> = this._criarForm();
  editingId: number | null = null;
  areas: Area[] = [];

  constructor(
    private _familiaService: FamiliaService,
    private _areaService: AreaService,
    private _route: ActivatedRoute,
    private _router: Router
  ) {
    this.areas = this._areaService.getAll();
    this._route.queryParams.subscribe(p => {
      const id = p['id'] ? Number(p['id']) : null;
      if (id) this._carregarParaEdicao(id);
    });
  }

  private _criarForm(): Partial<Familia> {
    return {
      nomeReferencia: '',
      bairro: '',
      microregiao: '',
      numeroMembros: 1,
      prioridade: 'media',
      situacao: 'aguardando_visita',
      vinculoCras: ''
    };
  }

  private _carregarParaEdicao(id: number) {
    const f = this._familiaService.getById(id);
    if (!f) return;
    this.editingId = id;
    this.form = { ...f };
  }

  salvar(): void {
    if (!this.form.nomeReferencia || !this.form.bairro) return;
    if (this.editingId) {
      this._familiaService.update(this.editingId, this.form as Partial<Familia>);
    } else {
      const toAdd = { ...(this.form as Omit<Familia, 'id'>) };
      this._familiaService.add(toAdd);
    }
    this._router.navigate(['/familias/list']);
  }

  cancelar() {
    this._router.navigate(['/familias/list']);
  }
}