import { useEffect, useState } from "react";
import {
  getServices,
  getCategories,
  createService,
  updateService,
  deleteService,
} from "../services/adminService";

function ManageServices() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);

  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // ===============================
// Edit Service States
// ===============================
const [editingId, setEditingId] = useState(null);

const [editServiceName, setEditServiceName] = useState("");
const [editDescription, setEditDescription] = useState("");
const [editDuration, setEditDuration] = useState("");
const [editPrice, setEditPrice] = useState("");
const [editCategoryId, setEditCategoryId] = useState("");
  useEffect(() => {
    loadServices();
    loadCategories();
  }, []);

  // ===============================
  // Load Services
  // ===============================
  const loadServices = async () => {
    try {
      const response = await getServices();
      setServices(response.services || response);
    } catch (error) {
      console.error("Failed to load services:", error);
    }
  };

  // ===============================
  // Load Categories
  // ===============================
  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  // ===============================
  // Add Service
  // ===============================
  const handleAddService = async () => {
    if (
      !serviceName ||
      !description ||
      !duration ||
      !price ||
      !categoryId
    ) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      await createService({
        service_name: serviceName,
        description,
        duration: Number(duration),
        price: Number(price),
        categoryId: Number(categoryId),
      });

      alert("Service added successfully!");

      setServiceName("");
      setDescription("");
      setDuration("");
      setPrice("");
      setCategoryId("");

      loadServices();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to add service."
      );
    }
  };
 // ===============================
// Delete Service
// ===============================
const handleDeleteService = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this service?"
  );

  if (!confirmDelete) return;

  try {
    await deleteService(id);

    alert("Service deleted successfully!");

    loadServices();
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to delete service."
    );
  }
}; 
 // ===============================
// Update Service
// ===============================
const handleUpdateService = async () => {
  if (
    !editServiceName ||
    !editDescription ||
    !editDuration ||
    !editPrice ||
    !editCategoryId
  ) {
    alert("Please fill in all fields.");
    return;
  }

  try {
    await updateService(editingId, {
      service_name: editServiceName,
      description: editDescription,
      duration: Number(editDuration),
      price: Number(editPrice),
      categoryId: Number(editCategoryId),
    });

    alert("Service updated successfully!");

    setEditingId(null);
    setEditServiceName("");
    setEditDescription("");
    setEditDuration("");
    setEditPrice("");
    setEditCategoryId("");

    loadServices();
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to update service."
    );
  }
}; 

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-pink-500">
        Manage Services
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        View and manage all services.
      </p>

      {/* Add Service */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-pink-500 mb-4">
          Add New Service
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Service Name"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />

          <input
            type="number"
            placeholder="Duration (minutes)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleAddService}
          className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg transition"
        >
          Add Service
        </button>
      </div>
{/* Edit Service */}
{editingId && (
  <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-6 mb-8">
    <h2 className="text-2xl font-semibold text-yellow-700 mb-4">
      Edit Service
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Service Name"
        value={editServiceName}
        onChange={(e) => setEditServiceName(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2"
      />

      <input
        type="text"
        placeholder="Description"
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2"
      />

      <input
        type="number"
        placeholder="Duration"
        value={editDuration}
        onChange={(e) => setEditDuration(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2"
      />

      <input
        type="number"
        placeholder="Price"
        value={editPrice}
        onChange={(e) => setEditPrice(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2"
      />

      <select
        value={editCategoryId}
        onChange={(e) => setEditCategoryId(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2"
      >
        <option value="">Select Category</option>

        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

    </div>

    <div className="mt-6 flex gap-4">

      <button
        onClick={handleUpdateService}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg"
      >
        Update Service
      </button>

      <button
        onClick={() => {
          setEditingId(null);
          setEditServiceName("");
          setEditDescription("");
          setEditDuration("");
          setEditPrice("");
          setEditCategoryId("");
        }}
        className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
      >
        Cancel
      </button>

    </div>
  </div>
)}
      {/* Service List */}
      {services.length === 0 ? (
        <p className="text-gray-500">No services found.</p>
      ) : (
        <div className="space-y-5">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white shadow-md rounded-xl p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-2xl font-semibold text-pink-500">
                  {service.service_name}
                </h2>

                <p className="text-gray-600 mt-2">
                  {service.description}
                </p>

                <div className="mt-3 space-y-1">
                  <p>
                    <strong>Duration:</strong> {service.duration} minutes
                  </p>

                  <p>
                    <strong>Price:</strong> ৳{service.price}
                  </p>

                  <p>
                    <strong>Category ID:</strong> {service.categoryId}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
               <button
  onClick={() => {
    setEditingId(service.id);
    setEditServiceName(service.service_name);
    setEditDescription(service.description);
    setEditDuration(service.duration);
    setEditPrice(service.price);
    setEditCategoryId(service.categoryId);
  }}
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
>
  Edit
</button>

                <button
  onClick={() => handleDeleteService(service.id)}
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

export default ManageServices;