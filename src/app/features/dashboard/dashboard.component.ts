import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamiliaService } from '../../../core/services/familia.service';
import { AreaService } from '../../../core/services/area.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  totalFamilias = 0;
  totalAlcancadas = 0;
  totalAreas = 0;
  taxaCobertura = 0;

  constructor(
    private _familiaService: FamiliaService,
    private _areaService: AreaService
  ) {
    const familias = this._familiaService.getAll();
    const areas = this._areaService.getAll();

    this.totalFamilias = familias.length;
    this.totalAreas = areas.length;
    this.totalAlcancadas = areas.reduce((acc, a) => acc + a.familiasAlcancadas, 0);
    const totalIdentificadas = areas.reduce((acc, a) => acc + a.familiasIdentificadas, 0);
    this.taxaCobertura = totalIdentificadas
      ? Math.round((this.totalAlcancadas / totalIdentificadas) * 100)
      : 0;
  }
}
