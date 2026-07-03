import { useEffect, useState } from "react";
import {
  getCategories,
  getServices,
  getAppointments,
} from "../services/adminService";

function AdminDashboard() {
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [servicesCount, setServicesCount] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  // ===============================
  // Load Dashboard Stats
  // ===============================
  const loadStats = async () => {
    try {
      const categoriesRes = await getCategories();
      const servicesRes = await getServices();
      const appointmentsRes = await getAppointments();

      setCategoriesCount(categoriesRes.length || 0);
      setServicesCount(servicesRes.services ? servicesRes.services.length : servicesRes.length);
      setAppointmentsCount(
        appointmentsRes.appointments
          ? appointmentsRes.appointments.length
          : appointmentsRes.length
      );
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-pink-500">
        Admin Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome to the Appointment Booking System Admin Panel.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* Categories */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold text-pink-500">
            Categories
          </h2>

          <p className="text-4xl font-bold mt-4">
            {categoriesCount}
          </p>
        </div>

        {/* Services */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold text-pink-500">
            Services
          </h2>

          <p className="text-4xl font-bold mt-4">
            {servicesCount}
          </p>
        </div>

        {/* Appointments */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold text-pink-500">
            Appointments
          </h2>

          <p className="text-4xl font-bold mt-4">
            {appointmentsCount}
          </p>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;