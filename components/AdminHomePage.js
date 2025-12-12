import React, { useState } from "react";
import { Menu, ShoppingCart, Plus, Edit2, Trash2, X } from "lucide-react";
import Logo from "./Logo";
import { AddCategory } from "./AddCategory";
import axios from "axios";
import { useEffect } from "react";

export default function FoodDeliveryDashboard() {
  const [activeCategory, setActiveCategory] = useState("All Dishes");
  const [showModal, setShowModal] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Pizzas",
  });

  const [userCategories, setUserCategories] = useState([]);
  const categories = [{ name: "All Dishes", count: 0 }];
  const secondaryCategories = [{ name: "", count: 0 }];
  const [logoUrl, setLogoUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const handleLogoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setLogoUrl(url);
    } catch (err) {
      console.log("Failed to upload logo: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const getCategories = async () => {
    try {
      const res = await axios.get("http://localhost:999/api/categories");
      setNewCategories(res.data);
    } catch (err) {
      console.log("Error loading categories:", err);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const [allDishes, setAllDishes] = useState([]);

  // --- FIX: handleDrop function definition added here ---
  const handleDrop = (files) => {
    if (files.length > 0) {
      const file = files[0];
      // Check if the file is an image
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          // Set the image state to a Base64 URL for preview
          setFormData((prev) => ({ ...prev, image: event.target.result }));
        };
        // Use readAsDataURL to get a string representation for image preview
        reader.readAsDataURL(file);
      } else {
        alert("Please select an image file.");
      }
    }
  };

  const getFilteredDishes = (categoryName) => {
    if (categoryName === "All Dishes") {
      return allDishes;
    }
    return allDishes.filter((dish) => dish.category === categoryName);
  };

  const getCategoryCount = (categoryName) => {
    if (categoryName === "All Dishes") {
      return allDishes.length;
    }
    return allDishes.filter((dish) => dish.category === categoryName).length;
  };

  const handleAddNew = (category) => {
    setEditingDish(null);
    setFormData({
      name: "",
      price: "",
      description: "",
      image: "",
      category: category === "All Dishes" ? "Pizzas" : category,
    });
    setShowModal(true);
  };

  const handleEdit = (dish) => {
    setEditingDish(dish);
    setFormData({
      name: dish.name,
      price: dish.price.toString(),
      description: dish.description,
      image: dish.image,
      category: dish.category,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        // Send the DELETE request to the new endpoint
        const response = await fetch(`/category/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          // If deletion succeeds on the backend, update the state
          setAllDishes(allDishes.filter((dish) => dish.id !== id));
        } else {
          // Handle deletion failure
          const errorData = await response.json();
          alert(`Failed to delete category: ${errorData.message}`);
        }
      } catch (error) {
        console.error("API Error:", error);
        alert("An error occurred while connecting to the server.");
      }
    }
  };

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.price ||
      !formData.description ||
      !formData.image
    ) {
      alert("Refill all the section!!!");
      return;
    }

    if (editingDish) {
      setAllDishes(
        allDishes.map((dish) =>
          dish.id === editingDish.id
            ? { ...dish, ...formData, price: parseFloat(formData.price) }
            : dish
        )
      );
    } else {
      const newDish = {
        id: Date.now(),
        ...formData,
        price: parseFloat(formData.price),
      };
      try {
        axios.post("http://localhost:999/dishRoutes", {
          foodName: formData.name,
          price: formData.price,
          ingredients: formData.description,
          image: "formData.image",
        });
        alert("succeess");
      } catch (err) {
        console.log(err);
      }
      setAllDishes([...allDishes, newDish]);
    }

    setShowModal(false);
  };

  const displayedDishes = getFilteredDishes(activeCategory);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6">
        <div className="flex items-center gap-3 mb-8">
          <Logo />
        </div>

        <nav className="space-y-2">
          <button className="flex items-center gap-3 w-full px-4 py-3 bg-gray-900 text-white rounded-xl font-medium cursor-pointer">
            <Menu size={20} />
            Food menu
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl font-medium cursor-pointer">
            <ShoppingCart size={20} />
            Orders
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/*Header Avatar icon}
         <div className="flex justify-between items-center mb-6 flex pl-470 ">
         
          <div className="w-10 h-10 bg-purple-500 rounded-full overflow-hidden cursor-pointer">
            <img
              src="./Avatar.png"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Category Section */}
        <div className="bg-white rounded-2xl p-6 mb-8 border-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Dishes category
          </h2>
          <AddCategory />
        </div>

        {/* Dishes Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            {activeCategory} ({displayedDishes.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Add New Card */}
            <div
              onClick={() => handleAddNew(activeCategory)}
              className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[280px] hover:border-red-400 hover:bg-red-50 transition-all cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center mb-4">
                <Plus size={28} />
              </div>
              <p className="text-gray-600 font-medium text-center">
                Add new Dish to
                <br />
                {activeCategory}
              </p>
            </div>

            {/* Dish Cards */}
            {displayedDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="relative">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={() => handleEdit(dish)}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-50"
                    >
                      <Edit2 size={18} className="text-blue-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(dish.id)}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-red-500 font-semibold text-lg">
                      {dish.name}
                    </h4>
                    <span className="font-bold text-gray-800">
                      ${dish.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{dish.description}</p>
                  <div className="mt-2">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {dish.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                {editingDish ? "Хоол засах" : "Add new food"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Food name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="12.99"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  rows={3}
                  placeholder="Food description"
                />
              </div>

              <div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Image
                    </label>

                    {formData.image && (
                      <div className="relative mb-4 ">
                        <img
                          src={formData.image}
                          alt="Preview"
                          className="w-full h-40 object-cover rounded-lg border-2"
                        />
                        <button
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, image: "" }))
                          }
                          className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full cursor-pointer flex items-center justify-center hover:bg-red-600 transition-all"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}

                    {!formData.image && (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        disabled={uploading}
                        className="mb-4 p-2 border border-gray-300 rounded"
                      />
                    )}

                    {/* Hidden File Input */}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sections
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  {userCategories.map((catName) => (
                    <option key={catName} value={catName}>
                      {catName}
                    </option>
                  ))}

                  {userCategories.length === 0 && (
                    <option value="" disabled>
                      Category not found!!!!!!
                    </option>
                  )}
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300  cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600  cursor-pointer transition-all"
                >
                  {editingDish ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
