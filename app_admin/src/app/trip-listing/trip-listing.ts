import { Component, inject, OnInit, signal } from '@angular/core';
import { trips } from '../data/trips';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trips';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',

})
export class TripListing implements OnInit {
trips = signal<Trip[]>([]);
  message: string = "";

constructor(private tripDataService: TripDataService, private router: Router,) {
console.log('trip-listing constructor');
}

  authenticateService = inject(AuthenticationService);


 

private getStuff(): void {
  console.log('1. getStuff called');

  this.tripDataService.getTrips().subscribe({
    next: (value: Trip[]) => {
      console.log('2. API RESPONSE:', value);

      this.trips.set(value);

      console.log('3. this.trips:', this.trips);
    },
    error: (error) => {
      console.error('API ERROR:', error);
    }
  });
}


ngOnInit(): void {
    console.log('ngOnInit');
this.getStuff();
  }


addTrip(): void {
  this.router.navigate(['add-trip']);
}


isLoggedIn(){
  return this.tripDataService
}
}