import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TempleService } from '../../services/temple.service';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css']
})
export class HomePage implements OnInit {
  templeInfo: any;
  weeklyEvents: any[] = [];
  hours: any;

  constructor(
    private router: Router,
    private templeService: TempleService,
    private eventService: EventService
  ) { }

  ngOnInit() {
    this.templeInfo = this.templeService.getTempleInfo();
    this.hours = this.templeService.getHours();
    this.weeklyEvents = this.eventService.getEvents();
  }

  navigateTo(route: string) {
    this.router.navigate([`/${route}`]);
  }

  callTemple() {
    window.location.href = `tel:${this.templeInfo.phone}`;
  }

  openWebsite() {
    window.open(this.templeInfo.website, '_blank');
  }
}
