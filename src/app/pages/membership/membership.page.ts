import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-membership',
  templateUrl: './membership.page.html',
  styleUrls: ['./membership.page.css']
})
export class MembershipPage implements OnInit {
  membershipPlans = [
    {
      name: 'Individual',
      price: '$50',
      period: 'per year',
      benefits: [
        'Temple access',
        'Event invitations',
        'Newsletter'
      ]
    },
    {
      name: 'Family',
      price: '$100',
      period: 'per year',
      benefits: [
        'Temple access for all family members',
        'Event invitations',
        'Newsletter',
        'Family parking'
      ]
    },
    {
      name: 'Sponsorship',
      price: '$250+',
      period: 'per year',
      benefits: [
        'Premium temple access',
        'VIP event access',
        'Recognition in temple',
        'Newsletter',
        'Free priest service (once per year)'
      ]
    }
  ];

  constructor() { }

  ngOnInit() {
  }

  subscribe(plan: any) {
    alert(`Subscription for ${plan.name} plan initiated. Redirecting to payment...`);
    // TODO: Integrate with payment gateway
  }

  viewDetails() {
    window.open('https://hinduculturalcenter.org/membership/', '_blank');
  }
}
