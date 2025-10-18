import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface VehicleType {
  id: string;
  name: string;
  ratePerHour: number;
}

interface Vehicle {
  id: string;
  type: string;
  typeName: string;
  licensePlate: string;
  entryTime: Date;
  ratePerHour: number;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css',
})
export class RegistroComponent implements OnInit, OnDestroy {
  vehicleTypes: VehicleType[] = [
    { id: 'bicycle', name: 'Bicicleta', ratePerHour: 1000 },
    { id: 'motorcycle', name: 'Moto', ratePerHour: 2000 },
    { id: 'electric-motorcycle', name: 'Moto Eléctrica', ratePerHour: 2500 },
    { id: 'car', name: 'Automóvil', ratePerHour: 3000 },
    { id: 'suv', name: 'Camioneta', ratePerHour: 4000 }
  ];

  vehicle = {
    type: '',
    licensePlate: '',
    entryTime: new Date()
  };

  currentTime: Date = new Date();
  currentRate: number = 0;
  private clockInterval: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.startClock();
    // Inicializar la hora de entrada
    this.vehicle.entryTime = new Date();
  }

  ngOnDestroy() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  private startClock() {
    this.clockInterval = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  onVehicleTypeChange() {
    const selectedType = this.vehicleTypes.find(type => type.id === this.vehicle.type);
    this.currentRate = selectedType ? selectedType.ratePerHour : 0;
  }

  onSubmit() {
    const selectedType = this.vehicleTypes.find(type => type.id === this.vehicle.type);
    if (!selectedType) return;

    const newVehicle: Vehicle = {
      id: Date.now().toString(), // Unique ID based on timestamp
      type: this.vehicle.type,
      typeName: selectedType.name,
      licensePlate: this.vehicle.licensePlate.toUpperCase(),
      entryTime: new Date(),
      ratePerHour: this.currentRate
    };

    // Get existing vehicles from localStorage or initialize empty array
    const existingVehicles: Vehicle[] = JSON.parse(localStorage.getItem('parkedVehicles') || '[]');
    
    // Add new vehicle
    existingVehicles.push(newVehicle);
    
    // Save back to localStorage
    localStorage.setItem('parkedVehicles', JSON.stringify(existingVehicles));

    // Reset form
    this.vehicle = {
      type: '',
      licensePlate: '',
      entryTime: new Date()
    };
    this.currentRate = 0;

    // Navigate to listado
    this.router.navigate(['/listado']);
  }
}
