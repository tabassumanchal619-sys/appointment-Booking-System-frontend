import { useEffect, useState } from "react";
import {
  getAppointments,
  approveAppointment,
  rejectAppointment,
  completeAppointment,
  deleteAppointment,
} from "../services/adminService";

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  // ===============================
  // Load Appointments
  // ===============================
  const loadAppointments = async () => {
    try {
      const response = await getAppointments();
      setAppointments(response.appointments || []);
    } catch (error) {
      console.error("Failed to load appointments:", error);
    }
  };

  // ===============================
  // Approve Appointment
  // ===============================
  const handleApprove = async (id) => {
    try {
      await approveAppointment(id);

      alert("Appointment approved successfully!");

      loadAppointments();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to approve appointment."
      );
    }
  };

  // ===============================
  // Reject Appointment
  // ===============================
  const handleReject = async (id) => {
    try {
      await rejectAppointment(id);

      alert("Appointment rejected successfully!");

      loadAppointments();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to reject appointment."
      );
    }
  };

  // ===============================
  // Complete Appointment
  // ===============================
  const handleComplete = async (id) => {
    try {
      await completeAppointment(id);

      alert("Appointment completed successfully!");

      loadAppointments();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to complete appointment."
      );
    }
  };

  // ===============================
  // Delete Appointment
  // ===============================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) return;

    try {
      await deleteAppointment(id);

      alert("Appointment deleted successfully!");

      loadAppointments();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to delete appointment."
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-pink-500">
        Manage Appointments
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        View and manage all appointments.
      </p>

      {appointments.length === 0 ? (
        <p className="text-gray-500">
          No appointments found.
        </p>
      ) : (
        <div className="space-y-5">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white shadow-md rounded-xl p-6"
            >
              <h2 className="text-2xl font-semibold text-pink-500">
                Appointment #{appointment.id}
              </h2>

              <div className="mt-4 space-y-2">
                <p>
                  <strong>User:</strong>{" "}
                  {appointment.User?.name}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {appointment.User?.email}
                </p>

                <p>
                  <strong>Service:</strong>{" "}
                  {appointment.Service?.service_name}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {appointment.date}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {appointment.time}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="font-semibold text-blue-600">
                    {appointment.status}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => handleApprove(appointment.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReject(appointment.id)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Reject
                </button>

                <button
                  onClick={() => handleComplete(appointment.id)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Complete
                </button>

                <button
                  onClick={() => handleDelete(appointment.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageAppointments;