import { Injectable } from '@angular/core';

export interface Event {
  id: string;
  title: string;
  date: Date;
  time: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private events: Event[] = [
    {
      id: '1',
      title: 'Rudrabhishekam',
      date: new Date(),
      time: '6:30 PM',
      description: 'Sacred ritual performed every Monday'
    },
    {
      id: '2',
      title: 'Hanuman Chalisa',
      date: new Date(),
      time: '6:30 PM',
      description: 'Recitation held every Tuesday'
    }
  ];

  constructor() { }

  getEvents(): Event[] {
    return this.events;
  }

  getEventById(id: string): Event | undefined {
    return this.events.find(e => e.id === id);
  }

  addEvent(event: Event): void {
    this.events.push(event);
  }
}
