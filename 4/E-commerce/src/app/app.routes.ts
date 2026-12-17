import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Product } from './product/product';
import { SinglePage } from './single-page/single-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'About',
    component: About,
  },
  {
    path: 'Contact',
    component: Contact,
  },
  {
    path: 'Product',
    component: Product,
  },
  {
    path: 'product/:id',
    component: SinglePage,
  },
];
