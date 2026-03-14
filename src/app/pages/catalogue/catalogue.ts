import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Carservice } from '../../services/car.service';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalogue.html',
  styleUrls: ['./catalogue.css']
})
export class Catalogue {
  cars: any[] = [];
  
  constructor(private carService: Carservice) {
    // Get ALL cars from service
    this.cars = this.carService.getAllCars();
  }
  
  getFuelIcon(fuelType: string): string {
    return '⛽';
  }
  
  // Method to navigate to car details
  goToCarDetails(carId: number) {
    window.location.href = `/voiture/${carId}`;
  }
  
  // Method to navigate to reservation
  goToReservation(carId: number) {
    window.location.href = `/reservation/${carId}`;
  }
}