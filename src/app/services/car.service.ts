import { Injectable } from "@angular/core";

interface CarModel {
    //  "Une voiture DOIT avoir ces 10 propriétés"
    id : number;
    brand : string;
    model : string;
    year : number;
    color : string;
    dailyPrice : number;
    isAvailable : boolean;
    fuelType : string; 
    seats : number;
    imageUrls : string[];
}

@Injectable({
    providedIn:'root'
})

export class Carservice {
    private cars: CarModel[] = [
  // Keep your existing 5 cars...
  {   
    id: 1,
    brand: "Ford",
    model: "Focus",
    year: 2023,
    color: "Argent",
    dailyPrice: 500,
    isAvailable: true,
    fuelType: "Essence",
    seats: 5,
    imageUrls: [
     "/images/ford-focus/ford-focus-backless.png",
      "/images/ford-focus/ford-focus-front.jpg",
      "/images/ford-focus/ford-focus-side.jpg",
      "/images/ford-focus/ford-focus-back.jpg",
      "/images/ford-focus/ford-focus-interior.jpg",
      "/images/ford-focus/ford-focus-full.jpg"
    ]
  },
  {   
    id: 2,
    brand: "BMW",
    model: "320d",
    year: 2024,
    color: "Noir",
    dailyPrice: 900,
    isAvailable: true,
    fuelType: "Diesel",
    seats: 5,
    imageUrls: [
      "/images/bmw-320d/bmw-320d-backless.png",
      "/images/bmw-320d/bmw-320d-front.jpg",
      "/images/bmw-320d/bmw-320d-side.jpg",
      "/images/bmw-320d/bmw-320d-back.jpg",
      "/images/bmw-320d/bmw-320d-full.jpg"
    ]
  },
  {   
    id: 3,
    brand: "Mercedes",
    model: "CLK 200",
    year: 2023,
    color: "Gris anthracite",
    dailyPrice: 1000,
    isAvailable: true,
    fuelType: "Essence",
    seats: 4,
    imageUrls: [
      "/images/mercedes-clk200/mercedes-clk200-backless.png",
      "/images/mercedes-clk200/mercedes-clk200-front.jpg",
      "/images/mercedes-clk200/mercedes-clk200-side.jpg",
      "/images/mercedes-clk200/mercedes-clk200-back.jpg",
      "/images/mercedes-clk200/mercedes-clk200-full.jpg"
    ]
  },
  {   
    id: 4,
    brand: "Mercedes",
    model: "G 63 AMG",
    year: 2024,
    color: "Blanc",
    dailyPrice: 2500,
    isAvailable: true,
    fuelType: "Essence",
    seats: 5,
    imageUrls: [
      "/images/mercedes-g63/g63-backless.png",
      "/images/mercedes-g63/g63-front.jpg",
      "/images/mercedes-g63/g63-side.jpg",
      "/images/mercedes-g63/g63-back.jpg",
      "/images/mercedes-g63/g63-full.jpg"
    ]
  },
  {   
    id: 5,
    brand: "Mercedes",
    model: "GLE 300d",
    year: 2024,
    color: "Bleu nuit",
    dailyPrice: 1200,
    isAvailable: true,
    fuelType: "Diesel",
    seats: 5,
    imageUrls: [
      "/images/mercedes-gle300d/mercedes-gle300d-backless.png",
      "/images/mercedes-gle300d/mercedes-gle300d-front.jpg",
      "/images/mercedes-gle300d/mercedes-gle300d-side.jpg",
      "/images/mercedes-gle300d/mercedes-gle300d-back.jpg",
      "/images/mercedes-gle300d/mercedes-gle300d-full.jpg"
    ]
  },
  // ADD THESE 3 NEW CARS FOR YOUR HOME PAGE:
  {   
    id: 6,
    brand: "Dacia",
    model: "Logan",
    year: 2023,
    color: "Blanc",
    dailyPrice: 250,
    isAvailable: true,
    fuelType: "Essence",
    seats: 5,
    imageUrls: [
      "/images/dacia-logan.png"
    ]
  },
  {   
    id: 7,
    brand: "Peugeot",
    model: "208",
    year: 2024,
    color: "Gris",
    dailyPrice: 300,
    isAvailable: true,
    fuelType: "Essence",
    seats: 5,
    imageUrls: [
      "/images/peugeot-208.jpg"
    ]
  },
  {   
    id: 8,
    brand: "Renault",
    model: "Clio Authentic+",
    year: 2024,
    color: "Bleu",
    dailyPrice: 400,
    isAvailable: true,
    fuelType: "Diesel",
    seats: 5,
    imageUrls: [
      "/images/clio5.jpg"
    ]
  }
];

    getAllCars() : CarModel[] {
        return this.cars;
    }
    
    getCarsById(id: number) : CarModel | undefined {
         return this.cars.find(car => car.id === id);
    }
}