import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TempleService {
  templeInfo = {
    name: 'Maa Durga Temple - Hindu Cultural Center of CT',
    address: '96 Chapel Street, Stratford, CT 06614',
    phone: '(203) 375-9898',
    email: 'contact@hinduculturalcenter.org',
    website: 'https://hinduculturalcenter.org',
    hours: {
      weekday: { open: '8:00 AM', close: '12:00 PM, 5:30 PM - 8:30 PM' },
      weekend: { open: '9:00 AM', close: '9:00 PM' }
    },
    taxId: 'IRS-ID: 04-3752474',
    socialMedia: {
      facebook: 'https://www.facebook.com/hinduculturalcenter/',
      youtube: 'https://www.youtube.com/@hcctemplect9934'
    }
  };

  constructor() { }

  getTempleInfo() {
    return this.templeInfo;
  }

  getAddress() {
    return this.templeInfo.address;
  }

  getPhone() {
    return this.templeInfo.phone;
  }

  getHours() {
    return this.templeInfo.hours;
  }
}
