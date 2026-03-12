import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type Truck = {
  id: number;
  licensePlate: string;
  vmax: number;
  driverBreak: number;
};

@Component({
  selector: 'app-all-trucks',
  imports: [RouterLink],
  templateUrl: './all-trucks.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AllTrucks {
  readonly trucksResource = httpResource<Truck[]>(() => 'https://localhost:7105/api/trucks');
}
