import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { NavComponent } from './nav/nav.component';
import { Calendar } from './calendar/calendar';
import { Goals } from './goals/goals';
import { Chores } from './chores/chores';

export const routes: Routes = [
    {    path: '',    component: Home  }, 
    {    path: 'login',    component: Login,  },
    {    path: 'calendar',    component: Calendar,  },
    {    path: 'goals',    component: Goals,  },
    {    path: 'chores',    component: Chores,  },
];
