import { TestBed } from '@angular/core/testing';
import { CartService } from './cart';

describe('CartService', () => {
  let service: CartService;

  const sampleProduct = {
    id: 1,
    title: 'Sample Backpack',
    price: 50,
    description: 'Durable everyday pack',
    category: 'accessories',
    image: 'https://example.com/bag.png',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
    service.clearCart();
  });

  it('adds items, updates quantities, and computes totals', () => {
    service.addToCart(sampleProduct);
    service.addToCart(sampleProduct);
    expect(service.getTotalCount()).toBe(2);
    expect(service.getTotalPrice()).toBe(100);

    service.updateQuantity(sampleProduct.id, -1);
    expect(service.getTotalCount()).toBe(1);
    expect(service.getTotalPrice()).toBe(50);

    service.removeFromCart(sampleProduct.id);
    expect(service.getTotalCount()).toBe(0);
    expect(service.getTotalPrice()).toBe(0);
  });
});
