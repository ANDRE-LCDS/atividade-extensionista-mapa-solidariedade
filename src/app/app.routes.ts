import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { FamiliasListComponent } from './features/familias/list/familias-list.component';
import { FamiliasFormComponent } from './features/familias/form/familias-form.component';
import { AreasComponent } from './features/areas/areas.component';
import { AreasListComponent } from './features/areas/list/areas-list.component';
import { AreasFormComponent } from './features/areas/form/areas-form.component';
import { DiagnosticoSocialComponent } from './features/diagnostico-social/diagnostico-social.component';
import { FamiliasComponent } from './features/familias/familias.component';


export const appRoutes: Routes = [
  { path: '', component: DashboardComponent, title: 'Painel - Ação Extensionista' },
    {
      path: 'familias',
      component: FamiliasComponent,
      title: 'Famílias em acompanhamento',
      children: [
        { path: '', redirectTo: 'list', pathMatch: 'full' },
        { path: 'list', component: FamiliasListComponent, title: 'Listagem de famílias' },
        { path: 'cadastro', component: FamiliasFormComponent, title: 'Cadastro de família' }
      ]
    },
  {
    path: 'areas',
    component: AreasComponent,
    title: 'Áreas e metrificação',
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: AreasListComponent, title: 'Listagem de áreas' },
      { path: 'cadastro', component: AreasFormComponent, title: 'Cadastro de área' }
    ]
  },
  { path: 'diagnostico-social', component: DiagnosticoSocialComponent, title: 'Diagnóstico social' },
  { path: '**', redirectTo: '' }
];
