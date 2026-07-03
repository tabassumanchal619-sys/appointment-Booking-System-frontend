import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { getAllServices } from "../services/serviceService";
import { getAllCategories } from "../services/categoryService";

function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const serviceData = await getAllServices();
        setServices(serviceData);

        const categoryData = await getAllCategories();
        setCategories(categoryData);
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    };

    fetchData();
  }, []);

  // Search filter only (category filter will be added next)
 const filteredServices = services.filter((service) => {
  const matchesSearch = service.service_name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "" ||
    service.categoryId === Number(selectedCategory);

  return matchesSearch && matchesCategory;
});

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center text-gray-800">
          Our Services
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Browse all available appointment services.
        </p>

        {/* Search Box */}
        <div className="mt-8">
          <input
            type="text"
            placeholder="🔍 Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-pink-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Category Dropdown */}
        <div className="mt-6">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full border border-pink-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <ServiceCard
  key={service.id}
  id={service.id}
  title={service.service_name}
  duration={service.duration}
  price={service.price}
/>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 text-lg">
              No matching services found.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Services;