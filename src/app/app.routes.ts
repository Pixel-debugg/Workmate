import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Admin } from './admin/admin';
import { Provider } from './provider/provider';
import { Seeker } from './seeker/seeker';
import { Postjob } from './provider/postjob/postjob';

export const routes: Routes = [
    {
        path: '', redirectTo: 'login', pathMatch: 'full'
    },
    {
        path: 'login', component: Login
    },
    {
        path: 'register', component: Register
    }, {
        path: 'admin', component: Admin,

    }, {
        path: 'provider', component: Provider,
        children:[
            {path:'postjob',component:Postjob}
        ]

    }, {
        path: 'seeker', component: Seeker,

    }
];
