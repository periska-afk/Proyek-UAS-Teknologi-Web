
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayoutLaundry from "./pages/laundry/admin/AdminLayoutLaundry";
import DashboardLaundry from "./pages/laundry/admin/DashboardLaundry";
import LaundryList from "./pages/laundry/admin/LaundryList";
import OrderList from "./pages/laundry/admin/OrderList";
import OrderDetailList from "./pages/laundry/admin/OrderDetailList";
import PaymentList from "./pages/laundry/admin/PaymentList";

import CustomerLayout from "./pages/laundry/customer/CustomerLayout";
import HomeCustomer from "./pages/laundry/customer/HomeCustomer";
import LaundryServiceCustomer from "./pages/laundry/customer/LaundryServiceCustomer";
import OrderCustomer from "./pages/laundry/customer/OrderCustomer";
import OrderHistoryCustomer from "./pages/laundry/customer/OrderHistoryCustomer";
import OrderStatusCustomer from "./pages/laundry/customer/OrderStatusCustomer";
import PaymentCustomer from "./pages/laundry/customer/PaymentCustomer";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin-laundry" replace />} />

      {/* ADMIN */}
      <Route path="/admin-laundry" element={<AdminLayoutLaundry />}>
        <Route index element={<DashboardLaundry />} />
        <Route path="laundries" element={<LaundryList />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="order-details" element={<OrderDetailList />} />
        <Route path="payments" element={<PaymentList />} />
      </Route>

      {/* CUSTOMER */}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route index element={<HomeCustomer />} />
        <Route path="services" element={<LaundryServiceCustomer />} />
        <Route path="order" element={<OrderCustomer />} />
        <Route path="status" element={<OrderStatusCustomer />} />
        <Route path="payment" element={<PaymentCustomer />} />
        <Route path="history" element={<OrderHistoryCustomer />} />
      </Route>
    </Routes>
  );
}
