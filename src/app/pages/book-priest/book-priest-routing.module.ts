import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookPriestPage } from './book-priest.page';

const routes: Routes = [{ path: '', component: BookPriestPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BookPriestPageRoutingModule { }
