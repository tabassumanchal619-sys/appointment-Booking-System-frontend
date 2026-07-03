import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/adminService";

function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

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
  // Add Category
  // ===============================
  const handleAddCategory = async () => {
    if (!name.trim()) {
      alert("Please enter a category name.");
      return;
    }

    try {
      await createCategory({ name });

      alert("Category added successfully!");

      setName("");

      loadCategories();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to add category."
      );
    }
  };

  // ===============================
  // Update Category
  // ===============================
  const handleUpdateCategory = async () => {
    if (!editName.trim()) {
      alert("Please enter a category name.");
      return;
    }

    try {
      await updateCategory(editingId, {
        name: editName,
      });

      alert("Category updated successfully!");

      setEditingId(null);
      setEditName("");

      loadCategories();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to update category."
      );
    }
  };

  // ===============================
  // Delete Category
  // ===============================
  const handleDeleteCategory = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCategory(id);

      alert("Category deleted successfully!");

      if (editingId === id) {
        setEditingId(null);
        setEditName("");
      }

      loadCategories();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to delete category."
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-pink-500">
        Manage Categories
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        View and manage all categories.
      </p>

      {/* Add Category */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-pink-500 mb-4">
          Add New Category
        </h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <button
            onClick={handleAddCategory}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg transition"
          >
            Add Category
          </button>
        </div>
      </div>

      {/* Edit Category */}
      {editingId && (
        <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-4">
            Edit Category
          </h2>

          <div className="flex gap-4">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <button
              onClick={handleUpdateCategory}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg transition"
            >
              Update Category
            </button>

            <button
              onClick={() => {
                setEditingId(null);
                setEditName("");
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Category List */}
      {categories.length === 0 ? (
        <p className="text-gray-500">No categories found.</p>
      ) : (
        <div className="space-y-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-semibold text-pink-500">
                  {category.name}
                </h2>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setEditingId(category.id);
                    setEditName(category.name);
                  }}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDeleteCategory(category.id)}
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

export default ManageCategories;