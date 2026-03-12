import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Trucks = {
  id: number;
  licensePlate: string;
};

@Component({
  selector: 'app-create-route',
  imports: [FormsModule],
  templateUrl: './create-route.html',
  styleUrls: ['./create-route.css'],
})
export class CreateRoute {
  private http = inject(HttpClient);

  TruckRoute = {
    truckId: signal(0),
    distance: signal(0),
    breakFrequency: signal(0),
    date: signal(Date.now())
  };

  readonly trucksResource = this.http.get<Trucks[]>('https://localhost:7105/api/trucks');
  trucks: Trucks[] = []; 


  fetchTrucks() {
    this.trucksResource.subscribe({
      next: (trucks) => {
        this.trucks = trucks; 
      },
      error: (error) => console.error(error),
    });
  }

  ngOnInit() {
    this.fetchTrucks();
  }

  createRoute() {
    const token = localStorage.getItem('jwt_token');
    if (!token) {
      console.error('Please log in to create a route.');
      return;
    }

    if (this.TruckRoute.truckId() <= 0 || this.TruckRoute.distance() <= 0 || this.TruckRoute.breakFrequency() < 0 || !this.TruckRoute.date()
    ) {
      return;
    }

    const body = {
      truckId: this.TruckRoute.truckId(),
      distance: this.TruckRoute.distance(),
      breakFrequency: this.TruckRoute.breakFrequency(),
      date: this.TruckRoute.date()
    };

    this.http.post('https://localhost:7105/api/trucksRoute/create', body, {
      headers: { Authorization: `Bearer ${token}` }
    }).subscribe({
      next: response => console.log('Route created:', response),
      error: error => console.error(error)
    });

    this.TruckRoute.truckId.set(0);
    this.TruckRoute.distance.set(0);
    this.TruckRoute.breakFrequency.set(0);
    this.TruckRoute.date.set(Date.now());
  }
}