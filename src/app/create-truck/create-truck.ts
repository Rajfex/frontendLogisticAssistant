import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-truck',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-truck.html',
  styleUrl: './create-truck.css',
})
export class CreateTruck {
  private http = inject(HttpClient);

    truck = {
      licensePlate: signal(''),
      vmax: signal(0),
      driverBreak: signal(0)
    };

  createTruck() {
  const url = 'https://localhost:7105/api/trucks/create';

  const token = localStorage.getItem('jwt_token');

  if (!token) {
    console.error('Please log in to create a truck.');
    return;
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  if (!this.truck.licensePlate() || this.truck.vmax() <= 0 || this.truck.driverBreak() < 0) {
    return;
  }

  const body = {
    licensePlate: this.truck.licensePlate(),
    vmax: this.truck.vmax(),
    driverBreak: this.truck.driverBreak()
  };

  this.http.post(url, body, { headers }).subscribe({
    next: (response) => {
      console.log('Truck created:', response);
    },
    error: (error) => {
      console.error(error);
    }
  });

  this.truck.licensePlate.set('');
  this.truck.vmax.set(0);
  this.truck.driverBreak.set(0);
}

}
