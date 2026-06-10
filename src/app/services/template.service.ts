import { Injectable } from '@angular/core';

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private services: Service[] = [
    {
      id: '1',
      name: 'Volunteer Registration',
      description: 'Join our volunteer community and serve the temple',
      icon: 'people'
    },
    {
      id: '2',
      name: 'Request Priest',
      description: 'Book a priest for rituals and ceremonies',
      icon: 'person'
    },
    {
      id: '3',
      name: 'Annadaan',
      description: 'Community meal service and donations',
      icon: 'restaurant'
    },
    {
      id: '4',
      name: 'Car Pooja',
      description: 'Bless your vehicle with car puja ceremony',
      icon: 'car'
    }
  ];

  constructor() { }

  getServices(): Service[] {
    return this.services;
  }

  getServiceById(id: string): Service | undefined {
    return this.services.find(s => s.id === id);
  }
}
