import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
   {path: '', component: Home},
   {path: 'product-list', component: ProductList},
   {path: 'about', component: About},
   {path: 'contact', component: Contact},
   {path: '**', component: PageNotFound},
];
