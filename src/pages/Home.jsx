import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { getAllServices } from "../services/serviceService";

function Home() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getAllServices();
        setServices(data);
      } catch (error) {
        console.error("Failed to load services:", error);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800">
            Book Your Appointment
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Schedule appointments quickly and easily using our online
            appointment booking system.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => navigate("/services")}
              className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-3 rounded-lg transition"
            >
              Explore Services
            </button>

            <button
              onClick={() => navigate("/login")}
              className="border border-pink-400 text-pink-500 px-6 py-3 rounded-lg hover:bg-pink-100 transition"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Featured Services */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Featured Services
          </h2>

          <p className="text-center text-gray-500 mt-3">
            Choose from our available appointment services.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {services.length > 0 ? (
              services.slice(0, 3).map((service) => (
                <ServiceCard
  key={service.id}
  id={service.id}
  title={service.service_name}
  duration={service.duration}
  price={service.price}
/>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No services available.
              </p>
            )}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate("/services")}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-lg transition"
            >
              View All Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;