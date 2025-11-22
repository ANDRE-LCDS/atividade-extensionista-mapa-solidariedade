import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AreaService } from '../../../../core/services/area.service';
import { Area } from '../../../../core/models/area.model';

@Component({
  standalone: true,
  selector: 'app-areas-list',
  imports: [CommonModule],
  templateUrl: './areas-list.component.html',
  styleUrls: ['./areas-list.component.scss']
})
export class AreasListComponent {
  areas: Area[] = [];

  constructor(private _areaService: AreaService, private _router: Router) {
    this._carregar();
  }

  private _carregar(): void {
    this.areas = this._areaService.getAll();
  }

  cobertura(area: Area): number {
    return area.familiasIdentificadas
      ? Math.round((area.familiasAlcancadas / area.familiasIdentificadas) * 100)
      : 0;
  }

  editar(a: Area) {
    this._router.navigate(['areas', 'cadastro'], { queryParams: { id: a.id } });
  }

  remover(a: Area) {
    if (!confirm(`Remover a área "${a.nome}"?`)) return;
    this._areaService.delete(a.id);
    this._carregar();
  }
}
