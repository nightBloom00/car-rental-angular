import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Carservice } from '../../services/car.service';

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css'
})
export class CarDetails implements OnInit {
  car: any = null;
  carId: number = 0;
  
  // Variables pour le carrousel
  selectedImage: string = '';
  currentIndex: number = 0;
  
  // Filtered images without backless
  displayImages: string[] = [];
  
  constructor(
    private route: ActivatedRoute,
    private carService: Carservice
  ) {}
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.carId = +params['id'];
      this.car = this.carService.getCarsById(this.carId);
      
      // Filter out backless images
      if (this.car?.imageUrls) {
        this.displayImages = this.car.imageUrls.filter((img: string) => 
          !img.includes('backless')
        );
        
        // If we have filtered images, use the first one
        if (this.displayImages.length > 0) {
          this.selectedImage = this.displayImages[0];
          this.currentIndex = 0;
        }
      }
    });
  }
  
  // Méthodes du carrousel
  selectImage(img: string, index: number) {
    this.selectedImage = img;
    this.currentIndex = index;
  }
  
  nextImage() {
    if (this.displayImages.length > 1) {
      this.currentIndex = (this.currentIndex + 1) % this.displayImages.length;
      this.selectedImage = this.displayImages[this.currentIndex];
    }
  }
  
  prevImage() {
    if (this.displayImages.length > 1) {
      this.currentIndex = (this.currentIndex - 1 + this.displayImages.length) % this.displayImages.length;
      this.selectedImage = this.displayImages[this.currentIndex];
    }
  }
}