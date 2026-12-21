import { Routes } from '@angular/router';
import { Home } from './pages/public/home/home';
import { ProductList } from './pages/public/products/product-list/product-list';
import { About } from './pages/public/about/about';
import { Contact } from './pages/public/contact/contact';
import { PageNotFound } from './pages/public/page-not-found/page-not-found';
import { ProductDetail } from './pages/public/products/product-detail/product-detail';
import { Login } from './pages/login/login';
import { PublicLayout } from './layout/public-layout/public-layout';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Dashboard } from './pages/admin/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'product-list', component: ProductList },
      { path: 'product-list/:id', component: ProductDetail },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
    ],
  },
  { path: 'login', component: Login },
  {
   path: 'admin',
   component: AdminLayout,
   children: [
      {path: '', component: Dashboard}
   ]
  },
  { path: '**', component: PageNotFound },
];
