import { Component } from '@angular/core';
import { CommonModule, KeyValue } from '@angular/common';
import { ChaveValorPipe } from '../../../core/pipes/chavevalor.pipe';
import { Router } from '@angular/router';
import { FamiliaService } from '../../../../core/services/familia.service';
import { Familia } from '../../../../core/models/familia.model';

@Component({
  standalone: true,
  selector: 'app-familias-list',
  imports: [CommonModule, ChaveValorPipe],
  templateUrl: './familias-list.component.html',
  styleUrls: ['./familias-list.component.scss']
})
export class FamiliasListComponent {
  familias: Familia[] = [];
  filtroPrioridade = '';
  filtroSituacao = '';

  optionsSituacoes: KeyValue<string, string>[] = [
    { key: '', value: 'Todas' },
    { key: 'aguardando_visita', value: 'Aguardando visita' },
    { key: 'em_acompanhamento', value: 'Em acompanhamento' },
    { key: 'concluido', value: 'Encerrado' }
  ];

  optionsPrioridade: KeyValue<string, string>[] = [
    { key: '', value: 'Todas' },
    { key: 'alta', value: 'Alta' },
    { key: 'media', value: 'Média' },
    { key: 'baixa', value: 'Baixa' }
  ];

  constructor(private _familiaService: FamiliaService, private _router: Router) {
    this.carregar();
  }

  carregar() {
    this.familias = this._familiaService.getAll();
  }

  onPrioridadeChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.filtroPrioridade = select?.value || '';
  }

  onSituacaoChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.filtroSituacao = select?.value || '';
  }


  get familiasFiltradas(): Familia[] {
    return this.familias.filter(f => {
      const matchPrioridade = this.filtroPrioridade ? f.prioridade === this.filtroPrioridade : true;
      const matchSituacao = this.filtroSituacao ? f.situacao === this.filtroSituacao : true;
      return matchPrioridade && matchSituacao;
    });
  }

  editar(f: Familia) {
    this._router.navigate(['familias', 'cadastro'], { queryParams: { id: f.id } });
  }

  remover(f: Familia) {
    if (!confirm(`Remover a família "${f.nomeReferencia}"?`)) return;
    this._familiaService.delete(f.id);
    this.carregar();
  }
}