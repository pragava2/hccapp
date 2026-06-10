import { Injectable } from '@angular/core';

export interface Program {
  id: string;
  name: string;
  category: string;
  description: string;
  schedule: string;
  instructor?: string;
  fee?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProgramService {
  private programs: Program[] = [
    {
      id: '1',
      name: 'Yoga Beginners',
      category: 'Yoga',
      description: 'Beginner yoga classes for all ages',
      schedule: 'Multiple times weekly',
      fee: 'Free'
    },
    {
      id: '2',
      name: 'Yoga Advanced',
      category: 'Yoga',
      description: 'Advanced yoga for experienced practitioners',
      schedule: 'Multiple times weekly',
      fee: 'Paid'
    },
    {
      id: '3',
      name: 'Kathak Class',
      category: 'Classical Dance',
      description: 'Classical Indian dance - Kathak style',
      schedule: 'Bi-weekly',
      instructor: 'Experienced instructors'
    },
    {
      id: '4',
      name: 'Bharatnatyam Class',
      category: 'Classical Dance',
      description: 'Bharatnatyam classical dance lessons',
      schedule: 'Weekly',
      instructor: 'Professional dancers'
    },
    {
      id: '5',
      name: 'Flute Class',
      category: 'Music',
      description: 'Learn to play the Indian flute',
      schedule: 'Weekly sessions',
      instructor: 'Music experts'
    }
  ];

  constructor() { }

  getPrograms(): Program[] {
    return this.programs;
  }

  getProgramsByCategory(category: string): Program[] {
    return this.programs.filter(p => p.category === category);
  }

  getAllCategories(): string[] {
    return [...new Set(this.programs.map(p => p.category))];
  }
}
