import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Vehicle {
  id: string;
  type: string;
  typeName: string;
  licensePlate: string;
  entryTime: Date;
  ratePerHour: number;
}

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.css',
})
export class ListadoComponent implements OnInit, OnDestroy {
  parkedVehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  currentTime: Date = new Date();
  private clockInterval: any;

  // Filtros
  filterText: string = '';
  filterType: string = '';
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  vehicleTypes = [
    { id: '', name: 'Todos los tipos' },
    { id: 'bicycle', name: 'Bicicleta' },
    { id: 'motorcycle', name: 'Moto' },
    { id: 'electric-motorcycle', name: 'Moto Eléctrica' },
    { id: 'car', name: 'Automóvil' },
    { id: 'suv', name: 'Camioneta' }
  ];

  ngOnInit() {
    this.loadVehicles();
    this.startClock();
    this.applyFilters();
  }

  ngOnDestroy() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  private startClock() {
    this.clockInterval = setInterval(() => {
      this.currentTime = new Date();
      this.applyFilters(); // Actualiza los tiempos y costos
    }, 1000);
  }

  private loadVehicles() {
    const vehiclesJson = localStorage.getItem('parkedVehicles');
    if (vehiclesJson) {
      this.parkedVehicles = JSON.parse(vehiclesJson).map((vehicle: any) => ({
        ...vehicle,
        entryTime: new Date(vehicle.entryTime)
      }));
      this.applyFilters();
    }
  }

  applyFilters() {
    let filtered = [...this.parkedVehicles];

    // Filtro por texto (placa)
    if (this.filterText) {
      const searchText = this.filterText.toLowerCase();
      filtered = filtered.filter(vehicle => 
        vehicle.licensePlate.toLowerCase().includes(searchText)
      );
    }

    // Filtro por tipo de vehículo
    if (this.filterType) {
      filtered = filtered.filter(vehicle => vehicle.type === this.filterType);
    }

    // Ordenamiento
    if (this.sortColumn) {
      filtered.sort((a, b) => {
        let comparison = 0;
        switch (this.sortColumn) {
          case 'licensePlate':
            comparison = a.licensePlate.localeCompare(b.licensePlate);
            break;
          case 'type':
            comparison = a.typeName.localeCompare(b.typeName);
            break;
          case 'entryTime':
            comparison = a.entryTime.getTime() - b.entryTime.getTime();
            break;
          case 'elapsedTime':
            comparison = this.calculateElapsedTimeInSeconds(a.entryTime) - 
                        this.calculateElapsedTimeInSeconds(b.entryTime);
            break;
        }
        return this.sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    this.filteredVehicles = filtered;
  }

  calculateElapsedTime(entryTime: Date): string {
    const now = new Date();
    const entry = new Date(entryTime);
    const diff = Math.floor((now.getTime() - entry.getTime()) / 1000); // difference in seconds

    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    const seconds = diff % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  private calculateElapsedTimeInSeconds(entryTime: Date): number {
    const now = new Date();
    const entry = new Date(entryTime);
    return Math.floor((now.getTime() - entry.getTime()) / 1000);
  }

  calculateCurrentCost(entryTime: Date, ratePerHour: number): number {
    const now = new Date();
    const entry = new Date(entryTime);
    const hoursElapsed = (now.getTime() - entry.getTime()) / (1000 * 60 * 60);
    return Math.ceil(hoursElapsed * ratePerHour);
  }

  sortBy(column: string) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.applyFilters();
  }

  getSortIcon(column: string): string {
    if (this.sortColumn !== column) return '⇅';
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }
}
