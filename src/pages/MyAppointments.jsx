import { useEffect, useState } from "react";
import {
  getMyAppointments,
  cancelAppointment,
  downloadAppointmentSlip,
} from "../services/appointmentService";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await getMyAppointments();
      setAppointments(response.appointments || []);
    } catch (error) {
      console.error("Failed to load appointments:", error);
    }
  };

  // Cancel Appointment
  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      await cancelAppointment(id);

      await loadAppointments();

      alert("Appointment cancelled successfully!");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to cancel appointment."
      );
    }
  };

  // Download PDF
  const handleDownloadPDF = async (appointmentId) => {
    try {
      const pdfBlob = await downloadAppointmentSlip(appointmentId);

      const url = window.URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `Appointment-${appointmentId}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Failed to download appointment PDF.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-center text-pink-500">
        My Appointments
      </h1>

      <p className="text-center text-gray-500 mt-3 mb-10">
        View all your booked appointments.
      </p>

      {appointments.length === 0 ? (
        <div className="text-center text-gray-500">
          No appointments found.
        </div>
      ) : (
        <div className="space-y-6">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white shadow-md rounded-xl p-6"
            >
              <h2 className="text-2xl font-semibold text-pink-500">
                {appointment.Service?.service_name || "No Service Name"}
              </h2>

              <div className="mt-4 space-y-2">
                <p>
                  <strong>Date:</strong> {appointment.date}
                </p>

                <p>
                  <strong>Time:</strong> {appointment.time}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="font-semibold text-blue-600">
                    {appointment.status}
                  </span>
                </p>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => handleDownloadPDF(appointment.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition"
                >
                  Download PDF
                </button>

                {appointment.status?.toLowerCase() === "pending" && (
                  <button
                    onClick={() => handleCancel(appointment.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                  >
                    Cancel Appointment
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;