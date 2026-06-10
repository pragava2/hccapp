import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-book-priest',
  templateUrl: './book-priest.page.html',
  styleUrls: ['./book-priest.page.css']
})
export class BookPriestPage implements OnInit {
  bookingForm: FormGroup;
  submitted = false;

  priestServices = [
    'Puja (Worship)',
    'Havan (Fire Ritual)',
    'Wedding Ceremony',
    'Naming Ceremony',
    'House Blessing',
    'Other'
  ];

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      serviceType: ['', [Validators.required]],
      date: ['', [Validators.required]],
      time: ['', [Validators.required]],
      details: ['']
    });
  }

  ngOnInit() {
  }

  submitBooking() {
    this.submitted = true;
    if (this.bookingForm.valid) {
      const formData = this.bookingForm.value;
      console.log('Booking submitted:', formData);
      // TODO: Send to backend API
      alert('Booking request submitted successfully! We will contact you soon.');
      this.bookingForm.reset();
      this.submitted = false;
    }
  }

  get f() {
    return this.bookingForm.controls;
  }
}
