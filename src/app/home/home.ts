import { Component } from '@angular/core';
import { HomeDashboardComponent } from '../home-dashboard/home-dashboard.component';

@Component({
  selector: 'app-home',
  imports: [HomeDashboardComponent],
  templateUrl: './home.html',
  styleUrl: './home.sass',
})
export class Home {

}
