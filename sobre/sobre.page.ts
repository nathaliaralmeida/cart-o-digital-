import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [IonicModule, RouterModule],
  templateUrl: './sobre.page.html',
})
export class SobrePage {}
