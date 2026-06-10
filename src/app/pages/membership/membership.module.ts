import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MembershipPageRoutingModule } from './membership-routing.module';
import { MembershipPage } from './membership.page';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, MembershipPageRoutingModule],
  declarations: [MembershipPage]
})
export class MembershipPageModule { }
