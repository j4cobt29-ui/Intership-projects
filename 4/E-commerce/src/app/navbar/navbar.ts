import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../cart';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  searchText: string = '';

  constructor(public cart_service: CartService, private router: Router) {}

  onSearch() {
    this.cart_service.searchQuery = this.searchText;
    this.router.navigate(['/Product']);
  }
}
