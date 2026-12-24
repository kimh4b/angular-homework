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
import { authGuard } from './guards/auth-guard';  

import { UserDashboard } from './pages/user-dashboard/user-dashboard';
import { adminGuard } from './guards/admin-guard';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { Products } from './pages/admin/products/products';
import { CreateProduct } from './pages/admin/products/create-product/create-product';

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

       {path: 'dashboard', component: UserDashboard},
      
    ],
  },
 
  { path: 'login', component: Login },

  {
   path: 'admin',
   component: AdminLayout,
   canActivate: [authGuard],
   canActivateChild: [adminGuard],
   children: [
      {path: '', component: Dashboard},
      {path: 'products', component: Products},
      {path: 'create-product', component: CreateProduct},
   ]
  },
  { path: '**', component: PageNotFound },
];
