import { Component, OnInit } from '@angular/core';
import { ProgramService } from '../../services/program.service';

@Component({
  selector: 'app-programs',
  templateUrl: './programs.page.html',
  styleUrls: ['./programs.page.css']
})
export class ProgramsPage implements OnInit {
  programs: any[] = [];
  categories: string[] = [];
  selectedCategory: string = '';

  constructor(private programService: ProgramService) { }

  ngOnInit() {
    this.categories = this.programService.getAllCategories();
    this.programs = this.programService.getPrograms();
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category) {
      this.programs = this.programService.getProgramsByCategory(category);
    } else {
      this.programs = this.programService.getPrograms();
    }
  }
}
