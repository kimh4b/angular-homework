import { Routes } from '@angular/router';
import { Home } from './pages/public/home/home';
import { ProductList } from './pages/public/products/product-list/product-list';
import { About } from './pages/public/about/about';
import { Contact } from './pages/public/contact/contact';
import { PageNotFound } from './pages/public/page-not-found/page-not-found';
import { ProductDetail } from './pages/public/products/product-detail/product-detail';
import { Checkout } from './pages/public/checkout/checkout';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { PublicLayout } from './layout/public-layout/public-layout';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { UserDashboard } from './pages/user-dashboard/user-dashboard';
import { adminGuard } from './guards/admin-guard';
import { Products } from './pages/admin/products/products';
import { CreateProduct } from './pages/admin/products/create-product/create-product';
import { Categories } from './pages/admin/categories/categories';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'product-list', component: ProductList },
      { path: 'product-list/:id', component: ProductDetail },
      { path: 'checkout', component: Checkout, canActivate: [authGuard] },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: 'dashboard', component: UserDashboard, canActivate: [authGuard] },
    ],
  },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard],
    canActivateChild: [adminGuard],
    children: [
      { path: '', component: Dashboard },
      { path: 'categories', component: Categories },
      { path: 'products', component: Products },
      { path: 'create-product', component: CreateProduct },
      { path: 'products/:id/edit', component: CreateProduct },
    ],
  },
  { path: '**', component: PageNotFound },
];
