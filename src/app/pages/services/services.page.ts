import { Component, OnInit } from '@angular/core';
import { TemplateService } from '../../services/template.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.page.html',
  styleUrls: ['./services.page.css']
})
export class ServicesPage implements OnInit {
  services: any[] = [];

  constructor(private templateService: TemplateService) { }

  ngOnInit() {
    this.services = this.templateService.getServices();
  }
}
