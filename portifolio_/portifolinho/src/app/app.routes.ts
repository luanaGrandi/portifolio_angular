import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { SobreMimComponent } from './Pages/sobre-mim/sobre-mim.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'sobreMim',
        component: SobreMimComponent
    },
];
