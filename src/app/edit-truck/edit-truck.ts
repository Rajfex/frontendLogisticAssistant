import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';


type Truck = {
  id: number;
  licensePlate: string;
  vmax: number;
  driverBreak: number;
};



@Component({
  selector: 'app-edit-truck',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './edit-truck.html',
  styleUrl: './edit-truck.css',
})
export class EditTruck {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id!: number;

  truck = {
    licensePlate: '',
    vmax: 0,
    driverBreak: 0
  };


  ngOnInit() {
    this.id = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    this.http.get<Truck>(`https://localhost:7105/api/trucks/${this.id}`).subscribe({
      next: (truck) => {
        this.truck.licensePlate = truck.licensePlate;
        this.truck.vmax = truck.vmax;
        this.truck.driverBreak = truck.driverBreak;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  updateTruck() {
    const token = localStorage.getItem('jwt_token');

    if (!token) {
      return;
    }

    if (!this.truck.licensePlate || this.truck.vmax <= 0 || this.truck.driverBreak < 0) {
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    const body = {
      licensePlate: this.truck.licensePlate,
      vmax: this.truck.vmax,
      driverBreak: this.truck.driverBreak
    };

    this.http.put(`https://localhost:7105/api/trucks/${this.id}`, body, { headers }).subscribe({
      next: () => {
        setTimeout(() => this.router.navigate(['/trucks', this.id]), 1000);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}
