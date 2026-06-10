import { Component, OnInit } from '@angular/core';
import { TempleService } from '../../services/temple.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.css']
})
export class ContactPage implements OnInit {
  templeInfo: any;

  constructor(private templeService: TempleService) { }

  ngOnInit() {
    this.templeInfo = this.templeService.getTempleInfo();
  }

  callTemple() {
    window.location.href = `tel:${this.templeInfo.phone}`;
  }

  openMap() {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(this.templeInfo.address)}`, '_blank');
  }

  sendEmail() {
    window.location.href = `mailto:${this.templeInfo.email}`;
  }

  openFacebook() {
    window.open(this.templeInfo.socialMedia.facebook, '_blank');
  }

  openYoutube() {
    window.open(this.templeInfo.socialMedia.youtube, '_blank');
  }
}
