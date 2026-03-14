import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  showPopup = false;

  onSubmit(event: Event) {
    event.preventDefault(); // empêche le rechargement de la page
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }
  // Empty - just displays your HTML/CSS
}