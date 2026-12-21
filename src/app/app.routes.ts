import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductList } from './products/product-list/product-list';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { ProductDetail } from './products/product-detail/product-detail';
import { Login } from './pages/login/login';

export const routes: Routes = [
   {path: '', component: Home},
   {path: 'product-list', component: ProductList},
   {path: 'product-list/:id', component: ProductDetail},
   {path: 'about', component: About},
   {path: 'contact', component: Contact},
   {path: 'login', component: Login},
   {path: '**', component: PageNotFound},
];
