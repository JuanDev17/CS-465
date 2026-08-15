import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trips';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
 
})
export class TripCard implements OnInit {

  @Input('trip') trip: any;

  authenticateService = inject(AuthenticationService);

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  public editTrip(trip: Trip){
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  isLoggedIn() {
    return this.authenticateService.isLoggedIn();
  }
}
