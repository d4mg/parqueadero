import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface VehicleRate {
  type: string;
  name: string;
  ratePerHour: number;
  description: string;
}

@Component({
  selector: 'app-tarifas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarifas.component.html',
  styleUrl: './tarifas.component.css',
})
export class TarifasComponent {
  vehicleRates: VehicleRate[] = [
    {
      type: 'bicycle',
      name: 'Bicicleta',
      ratePerHour: 1000,
      description: 'Espacio seguro para bicicletas con anclajes'
    },
    {
      type: 'motorcycle',
      name: 'Moto',
      ratePerHour: 2000,
      description: 'Área techada especial para motocicletas'
    },
    {
      type: 'electric-motorcycle',
      name: 'Moto Eléctrica',
      ratePerHour: 2500,
      description: 'Incluye punto de carga eléctrica'
    },
    {
      type: 'car',
      name: 'Automóvil',
      ratePerHour: 3000,
      description: 'Espacios amplios y señalizados'
    },
    {
      type: 'suv',
      name: 'Camioneta',
      ratePerHour: 4000,
      description: 'Espacios extra anchos para vehículos grandes'
    }
  ];
}
