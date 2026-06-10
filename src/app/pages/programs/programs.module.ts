import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ProgramsPageRoutingModule } from './programs-routing.module';
import { ProgramsPage } from './programs.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ProgramsPageRoutingModule],
  declarations: [ProgramsPage]
})
export class ProgramsPageModule { }
