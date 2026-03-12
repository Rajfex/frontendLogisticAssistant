import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { readonly } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';

type Truck = {
  id: number;
  licensePlate: string;
  vmax: number;
  driverBreak: number;
};

@Component({
  selector: 'app-truck-details',
  imports: [RouterLink],
  templateUrl: './truck-details.html',
  styleUrl: './truck-details.css',
})
export class TruckDetails {
  private http = inject(HttpClient);

  id!: number;
  truck!: Truck;
  
  ngOnInit() {    
    this.id = parseInt(window.location.pathname.split('/').pop() || '0', 10);
    console.log('Truck ID from URL:', this.id);
    let truckResource = this.getTruck(this.id)
    truckResource.subscribe({
      next: (truck) => {
        console.log('Fetched truck details:', truck);
        this.truck = truck;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  getTruck(id: number) {
    return this.http.get<Truck>(`https://localhost:7105/api/trucks/${id}`);
  }

  deleteTruck() {
    this.http.delete(`https://localhost:7105/api/trucks/${this.id}`).subscribe({
      next: () => {
        window.location.href = '/trucks'; 
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}