import { Routes } from '@angular/router';
import { CreateTruck } from './create-truck/create-truck';
import { AllTruckRoutes } from './all-routes/all-routes';
import { AllTrucks } from './all-trucks/all-trucks';
import { CreateRoute } from './create-route/create-route';
import { RegisterForm } from './register-form/register-form';
import { GanttChartComponent } from './gantt-chart/gantt-chart';
import { TruckDetails } from './truck-details/truck-details';
import { EditTruck } from './edit-truck/edit-truck';

export const routes: Routes = [
    { path: '', component: AllTrucks},
    { path: 'routes', component: AllTruckRoutes },
    { path: 'create-truck', component: CreateTruck },
    { path: 'create-route', component: CreateRoute },
    { path: 'register', component: RegisterForm },
    { path: 'gantt', component: GanttChartComponent },
    { path: 'trucks/:id', component: TruckDetails },
    { path: 'trucks/:id/edit', component: EditTruck }
];
