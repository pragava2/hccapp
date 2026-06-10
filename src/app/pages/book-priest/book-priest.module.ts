import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BookPriestPageRoutingModule } from './book-priest-routing.module';
import { BookPriestPage } from './book-priest.page';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, BookPriestPageRoutingModule],
  declarations: [BookPriestPage]
})
export class BookPriestPageModule { }
