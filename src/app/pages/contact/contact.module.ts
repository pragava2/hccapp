import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ContactPageRoutingModule } from './contact-routing.module';
import { ContactPage } from './contact.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ContactPageRoutingModule],
  declarations: [ContactPage]
})
export class ContactPageModule { }
