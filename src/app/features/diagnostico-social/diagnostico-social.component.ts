import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-diagnostico-social',
  imports: [CommonModule, FormsModule],
  templateUrl: './diagnostico-social.component.html',
  styleUrl: './diagnostico-social.component.scss'
})
export class DiagnosticoSocialComponent {
  anotacoes = '';
}
