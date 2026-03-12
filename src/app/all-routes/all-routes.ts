import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';

type TruckRoute = {
  id: number;
  truckId: number;
  distance: number;
  breakFrequency: number;
  date: string;
  truckVmax: number;
  truckDriverBreak: number;
  remainingToBreak: number;
  truck?: {
    id: number;
    licensePlate: string;
    vmax: number;
    driverBreak: number;
  };
};

@Component({
  selector: 'app-all-routes',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './all-routes.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AllTruckRoutes {
  readonly truckRoutesResource = httpResource<TruckRoute[]>(() => 'https://localhost:7105/api/trucksRoute');
}