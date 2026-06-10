import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { EventsPageRoutingModule } from './events-routing.module';
import { EventsPage } from './events.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, EventsPageRoutingModule],
  declarations: [EventsPage]
})
export class EventsPageModule { }
