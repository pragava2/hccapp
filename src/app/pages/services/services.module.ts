import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ServicesPageRoutingModule } from './services-routing.module';
import { ServicesPage } from './services.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ServicesPageRoutingModule],
  declarations: [ServicesPage]
})
export class ServicesPageModule { }
