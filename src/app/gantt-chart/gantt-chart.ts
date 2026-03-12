import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import Gantt from 'frappe-gantt';
import { HttpClient } from '@angular/common/http';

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

type GanttTask = {
  id: string;
  name: string;
  start: string;
  end: string;
};

@Component({
  selector: 'app-gantt-chart',
  templateUrl: './gantt-chart.html'
})
export class GanttChartComponent implements AfterViewInit {

  @ViewChild('ganttContainer', { static: true }) container!: ElementRef;
  private tasks: GanttTask[] = [];

  constructor(private http: HttpClient) {}

  ngAfterViewInit() {
    this.http.get<TruckRoute[]>('https://localhost:7105/api/trucksRoute')
      .subscribe(routes => {
        routes.forEach(r => this.calculateEnd(r));

        new Gantt(this.container.nativeElement, this.tasks, {
          view_mode: 'Quarter Day',      
          date_format: 'YYYY-MM-DD HH:mm'

        });
      });
  }

  private calculateEnd(route: TruckRoute) {
    const vmax = route.truck?.vmax ?? route.truckVmax;
    const driverBreak = route.truck?.driverBreak ?? route.truckDriverBreak;

    const driveMinutes = (route.distance / vmax) * 60;
    const remainingToBreak = route.remainingToBreak;

    const firstSegment = Math.min(remainingToBreak, driveMinutes);
    let remainingAfterFirst = driveMinutes - firstSegment;

    let numberOfBreaks = 0;
    if (remainingAfterFirst > 0) {
      numberOfBreaks++;
      numberOfBreaks += Math.floor(remainingAfterFirst / route.breakFrequency);
    }

    const totalMinutes = driveMinutes + numberOfBreaks * driverBreak;

    const startDate = new Date(route.date);
    const endDate = new Date(startDate.getTime() + totalMinutes * 60000);
    const truckName = route.truck?.licensePlate ?? 'Truck';

    this.addTask(truckName, startDate, endDate);
  }

  private addTask(name: string, start: Date, end: Date) {
    this.tasks.push({
      id: crypto.randomUUID(),
      name,
      start: this.formatDate(start),
      end: this.formatDate(end)
    });
  }

  private formatDate(date: Date) {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}