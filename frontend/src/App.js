import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import AdminDashboard from "./components/AdminDashboard";
import CustomerDashboard from "./components/CustomerDashboard";
import CreateRepairRequest from "./components/CreateRepairRequest";
import ContactUs from "./components/ContactUs";
import PrivateRoute from "./components/PrivateRoute";
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />

        <Route
  path="/admin/dashboard"
  element={
    <PrivateRoute requiredRole="admin">
      <AdminDashboard />
    </PrivateRoute>
  }
/>
        <Route
          path="/customer/dashboard"
          element={
            <PrivateRoute>
              <CustomerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/repair-request/new"
          element={
            <PrivateRoute>
              <CreateRepairRequest />
            </PrivateRoute>
          }
        />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
