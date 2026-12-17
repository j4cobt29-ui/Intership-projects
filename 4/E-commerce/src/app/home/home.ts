import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Accordion } from '../accordion/accordion';
import { Api } from '../api';
import { Carousel } from '../carousel/carousel';
import { CartService } from '../cart';

@Component({
  imports: [Carousel, Accordion, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  cards: any[] = [];

  constructor(
    private api_service: Api,
    private cdr: ChangeDetectorRef,
    private cart_service: CartService
  ) {}

  ngOnInit() {
    this.api_service.getProducts().subscribe((res: any) => {
      this.cards = res.slice(0, 4);
      this.cdr.detectChanges();
    });
  }

  addToCart(item: any) {
    this.cart_service.addToCart(item);
  }
}
