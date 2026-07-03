import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

// User Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Services from "../pages/Services";
import ServiceDetails from "../pages/ServiceDetails";
import BookAppointment from "../pages/BookAppointment";
import MyAppointments from "../pages/MyAppointments";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import Dashboard from "../pages/Dashboard";

// Admin Pages
import AdminDashboard from "../pages/AdminDashboard";
import ManageCategories from "../pages/ManageCategories";
import ManageServices from "../pages/ManageServices";
import ManageAppointments from "../pages/ManageAppointments";

// Route Protection
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= USER LAYOUT ================= */}
        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/services" element={<Services />} />

          <Route
            path="/services/:id"
            element={<ServiceDetails />}
          />

          <Route
            path="/book/:serviceId"
            element={
              <ProtectedRoute>
                <BookAppointment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-appointments"
            element={
              <ProtectedRoute>
                <MyAppointments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

        </Route>

        {/* ================= ADMIN LAYOUT ================= */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />

          <Route
            path="categories"
            element={<ManageCategories />}
          />

          <Route
            path="services"
            element={<ManageServices />}
          />

          <Route
            path="appointments"
            element={<ManageAppointments />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;