import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-familias',
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './familias.component.html',
  styleUrl: './familias.component.scss'
})
export class FamiliasComponent {
}
