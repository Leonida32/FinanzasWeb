import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/HomePage/Home'
import { LoginPage } from './Pages/LoginPage/Login';

export const routes: Routes = [
    { path: 'Home', component: HomeComponent },
    {path: '', component: LoginPage}
];
