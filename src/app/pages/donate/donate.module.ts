import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DonatePageRoutingModule } from './donate-routing.module';
import { DonatePage } from './donate.page';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, DonatePageRoutingModule],
  declarations: [DonatePage]
})
export class DonatePageModule { }
