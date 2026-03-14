import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Carservice } from '../../services/car.service';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reservation.html',
  styleUrls: ['./reservation.css']  
})
export class Reservation implements OnInit {
  carId: number = 0;
  car: any = null;
  
  // Dates
  startDate: string = '';
  endDate: string = '';
  totalDays: number = 1;
  totalPrice: number = 0;

  // Options
  options = {
    fullInsurance: false,   // 150 DH/jour
    babySeat: false,        // 30 DH (frais unique)
    additionalDriver: false // 50 DH (frais unique)
  };

  // Client
  customer = {
    name: '',
    email: '',
    phone: '',
    idNumber: '',
    address: ''
  };
  
  constructor(
    private route: ActivatedRoute,
    private carService: Carservice
  ) {}
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.carId = +params['id'];
      this.car = this.carService.getCarsById(this.carId);
      this.initializeDates();
    });
  }

  // Initialiser les dates
  initializeDates() {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    this.startDate = this.formatDate(today);
    this.endDate = this.formatDate(tomorrow);
    this.calculateTotal();
  }
  
  // Formater date pour input
  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Calculer TOTAL (jours + options)
  calculateTotal() {
    if (this.startDate && this.endDate) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);
      const diff = end.getTime() - start.getTime();
      
      // Jours minimum = 1
      this.totalDays = Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)));
      
      // Prix de base
      let basePrice = (this.car?.dailyPrice || 0) * this.totalDays;
      
      // Ajouter options
      let optionsPrice = 0;
      
      if (this.options.fullInsurance) {
        optionsPrice += 150 * this.totalDays; // 150 DH par jour
      }
      
      if (this.options.babySeat) {
        optionsPrice += 30; // Frais unique
      }
      
      if (this.options.additionalDriver) {
        optionsPrice += 50; // Frais unique
      }
      
      this.totalPrice = basePrice + optionsPrice;
    }
  }
  
  // Soumettre la réservation
  submitReservation() {
    // Validation rapide
    if (!this.startDate || !this.endDate) {
      alert('Veuillez sélectionner les dates !');
      return;
    }
    
    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    
    if (end <= start) {
      alert('La date de fin doit être APRÈS la date de début !');
      return;
    }
    
    // Validation client
    if (!this.customer.name || !this.customer.email || !this.customer.phone || !this.customer.idNumber || !this.customer.address) {
      alert('Veuillez remplir TOUTES les informations requises !');
      return;
    }
    
    // Message de confirmation
    let optionsText = '';
    if (this.options.fullInsurance) optionsText += '• Assurance tous risques\n';
    if (this.options.babySeat) optionsText += '• Siège bébé\n';
    if (this.options.additionalDriver) optionsText += '• Conducteur supplémentaire\n';
    if (!optionsText) optionsText = '• Aucune option supplémentaire\n';
    
    const message = `
✅ RÉSERVATION CONFIRMÉE !

VÉHICULE:
${this.car.brand} ${this.car.model}
${this.car.dailyPrice} DH/jour

PÉRIODE:
${this.startDate} → ${this.endDate}
(${this.totalDays} jours)

OPTIONS:
${optionsText}
PRIX TOTAL: ${this.totalPrice} DH

CLIENT:
${this.customer.name}
${this.customer.email}
${this.customer.phone}
CNE/Passeport: ${this.customer.idNumber}

Merci pour votre confiance ! 🚗
    `;
    
    alert(message);
    
    // Pour débogage
    console.log('Réservation enregistrée:', {
      car: this.car,
      dates: { start: this.startDate, end: this.endDate, days: this.totalDays },
      options: this.options,
      customer: this.customer,
      totalPrice: this.totalPrice
    });
  }
}