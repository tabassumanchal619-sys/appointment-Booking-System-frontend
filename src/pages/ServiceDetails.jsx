import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getServiceById } from "../services/serviceService";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const data = await getServiceById(id);
        setService(data);
      } catch (error) {
        console.error("Failed to load service:", error);
      }
    };

    fetchService();
  }, [id]);

  if (!service) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading service...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <div className="bg-white rounded-xl shadow-lg p-8">

        {/* Service Icon */}
        <div className="w-24 h-24 bg-pink-100 rounded-full mx-auto flex items-center justify-center text-5xl">
          🌸
        </div>

        {/* Service Name */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mt-6">
          {service.service_name}
        </h1>

        {/* Description */}
        <p className="text-center text-gray-600 mt-4">
          {service.description}
        </p>

        {/* Service Information */}
        <div className="mt-10 space-y-4">

          <div className="flex justify-between border-b pb-3">
            <span className="font-semibold text-gray-700">
              Duration
            </span>
            <span>{service.duration} Minutes</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="font-semibold text-gray-700">
              Price
            </span>
            <span className="text-pink-500 font-bold">
              ৳ {service.price}
            </span>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-4">

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-pink-400 text-pink-500 rounded-lg hover:bg-pink-100 transition"
          >
            Back
          </button>

          <button
            onClick={() => navigate(`/book/${service.id}`)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-lg transition"
          >
            Book Appointment
          </button>

        </div>

      </div>
    </div>
  );
}

export default ServiceDetails;