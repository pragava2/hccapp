import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-donate',
  templateUrl: './donate.page.html',
  styleUrls: ['./donate.page.css']
})
export class DonatePage implements OnInit {
  donationAmounts = [25, 50, 100, 250, 500];
  selectedAmount: number = 0;

  constructor() { }

  ngOnInit() {
  }

  selectAmount(amount: number) {
    this.selectedAmount = amount;
  }

  donate() {
    if (this.selectedAmount > 0) {
      // Integrate with payment gateway
      alert(`Donation of $${this.selectedAmount} initiated. Integrate with Stripe/PayPal here.`);
    }
  }

  donateOnline() {
    window.open('https://hinduculturalcenter.org/donate/', '_blank');
  }
}
