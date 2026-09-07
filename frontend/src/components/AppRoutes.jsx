import React from 'react';
import { Routes, Route } from 'react-router-dom';

import HomeView from './Home';
import FeaturedProducts from './ShopProduct';
import Plantcare from './Plantcare';
import PestManagement from './PestManagement';
import WateringGuide from './WateringGuide';
import LightDynamicsGuide from './LightDynamicsGuide';
import SoilScienceGuide from './SoilScienceGuide';
import RepottingBasicsGuide from './RepottingBasicsGuide';
import PropagationGuide from './PropagationGuide';
import OurStory from './OurStory';

import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import OrderConfirmation from '../pages/OrderConfirmation';
import OrderHistory from '../pages/OrderHistory';
import ProductDetail from '../pages/ProductDetail';
import PlantDoctorPage from '../pages/PlantDoctorPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';

export default function AppRoutes() {

  return (
    <Routes>
      <Route path="/" element={<HomeView />} />
      <Route path="/shop" element={<FeaturedProducts />} />
      <Route path="/care" element={<Plantcare />} />
      <Route path="/pest" element={<PestManagement />} />
      <Route path="/story" element={<OurStory />} />
      <Route path="/doctor" element={<PlantDoctorPage />} />

      <Route path="/care/watering" element={<WateringGuide />} />
      <Route path="/care/light" element={<LightDynamicsGuide />} />
      <Route path="/care/soil" element={<SoilScienceGuide />} />
      <Route path="/care/repotting" element={<RepottingBasicsGuide />} />
      <Route path="/care/pest" element={<PestManagement />} />
      <Route path="/care/propagation" element={<PropagationGuide />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
      <Route path="/orders" element={<OrderHistory />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
    </Routes>
  );
}