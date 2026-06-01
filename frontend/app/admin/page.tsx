"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function AdminPage() {

  const [users, setUsers] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
  const [deletingServiceId, setDeletingServiceId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    city: "",
    description: "",
    price: "",
    image_url: "",
    rating: "",
    latitude: "",
    longitude: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    fetchDashboardData();
    

  }, []);

const fetchDashboardData = async () => {

  try {

    const token =
      localStorage.getItem("token");

    const usersResponse =
      await axios.get(
        "http://localhost:5000/api/admin/users",
        {
          headers: {
            Authorization: token,
          },
        }
      );

    setUsers(usersResponse.data.users);

    const bookingsResponse =
      await axios.get(
        "http://localhost:5000/api/admin/bookings",
        {
          headers: {
            Authorization: token,
          },
        }
      );

    setBookings(
      bookingsResponse.data.bookings
    );

    const reviewsResponse =
      await axios.get(
        "http://localhost:5000/api/admin/reviews",
        {
          headers: {
            Authorization: token,
          },
        }
      );
      console.log(
  "REVIEWS RESPONSE:",
  reviewsResponse.data
);

    setReviews(
      reviewsResponse.data.reviews
    );

    const servicesResponse =
      await axios.get(
        "http://localhost:5000/api/services"
      );

    setServices(
      servicesResponse.data.services
    );

    const analyticsResponse =
      await axios.get(
        "http://localhost:5000/api/admin/analytics",
        {
          headers: {
            Authorization: token,
          },
        }
      );

    setAnalytics(analyticsResponse.data.analytics);

  } catch (error) {

    console.log(error);

    alert(
      "Admin Access Required"
    );

  }

};

const handleAddService = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    setLoading(true);
    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:5000/api/admin/services",
      formData,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    alert("Service added successfully!");
    
    setFormData({
      name: "",
      category: "",
      city: "",
      description: "",
      price: "",
      image_url: "",
      rating: "",
      latitude: "",
      longitude: "",
    });

    setShowAddForm(false);

    await fetchDashboardData();

  } catch (error: any) {
    console.log(error);
    alert(error.response?.data?.message || "Failed to add service");
  } finally {
    setLoading(false);
  }
};

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleOpenEditForm = (service: any) => {
  setEditingServiceId(service.id);
  setFormData({
    name: service.name,
    category: service.category,
    city: service.city,
    description: service.description,
    price: service.price || "",
    image_url: service.image_url || "",
    rating: service.rating || "",
    latitude: service.latitude || "",
    longitude: service.longitude || "",
  });
  setShowEditForm(true);
};

const handleEditService = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    setLoading(true);
    const token = localStorage.getItem("token");

    const response = await axios.put(
      `http://localhost:5000/api/admin/services/${editingServiceId}`,
      formData,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    alert("Service updated successfully!");
    
    setFormData({
      name: "",
      category: "",
      city: "",
      description: "",
      price: "",
      image_url: "",
      rating: "",
      latitude: "",
      longitude: "",
    });

    setShowEditForm(false);
    setEditingServiceId(null);

    await fetchDashboardData();

  } catch (error: any) {
    console.log(error);
    alert(error.response?.data?.message || "Failed to update service");
  } finally {
    setLoading(false);
  }
};

const handleDeleteService = async (serviceId: number) => {
  if (!confirm("Are you sure you want to delete this service? This action cannot be undone.")) {
    return;
  }

  try {
    setLoading(true);
    const token = localStorage.getItem("token");

    const response = await axios.delete(
      `http://localhost:5000/api/admin/services/${serviceId}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    alert("Service deleted successfully!");
    
    await fetchDashboardData();

  } catch (error: any) {
    console.log(error);
    alert(error.response?.data?.message || "Failed to delete service");
  } finally {
    setLoading(false);
  }
};

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="max-w-6xl mx-auto p-10">

        <h1 className="text-5xl font-bold mb-10">
          👨‍💼 Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Users
            </h2>

            <p className="text-4xl mt-4">
              {users.length}
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Services
            </h2>

            <p className="text-4xl mt-4">
              {services.length}
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Reviews
            </h2>

            <p className="text-4xl mt-4">
              {reviews.length}
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Bookings
            </h2>

            <p className="text-4xl mt-4">
              {bookings.length}
            </p>

          </div>

        </div>

        {/* ANALYTICS DASHBOARD */}
        <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">
          <h2 className="text-3xl font-bold mb-6">
            📊 Analytics Dashboard
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Total Users</h3>
              <p className="text-5xl font-bold mt-2">
                {analytics?.totalUsers || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Total Services</h3>
              <p className="text-5xl font-bold mt-2">
                {analytics?.totalServices || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Total Bookings</h3>
              <p className="text-5xl font-bold mt-2">
                {analytics?.totalBookings || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Total Reviews</h3>
              <p className="text-5xl font-bold mt-2">
                {analytics?.totalReviews || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Most Booked Service</h3>
              <p className="text-2xl font-bold mt-2">
                {analytics?.mostBookedService?.name || "N/A"}
              </p>
              <p className="text-sm mt-1">
                Bookings: {analytics?.mostBookedService?.booking_count || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-xl text-white">
              <h3 className="text-lg font-semibold">Most Popular Category</h3>
              <p className="text-2xl font-bold mt-2">
                {analytics?.mostPopularCategory?.category || "N/A"}
              </p>
              <p className="text-sm mt-1">
                Services: {analytics?.mostPopularCategory?.count || 0}
              </p>
            </div>
          </div>
        </div>

        {/* EDIT SERVICE FORM */}
        {showEditForm && (
          <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">
            <h2 className="text-3xl font-bold mb-6">
              Edit Service
            </h2>
            <form onSubmit={handleEditService} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Service Name *"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Category *"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City *"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                />
                <input
                  type="text"
                  name="image_url"
                  placeholder="Image URL"
                  value={formData.image_url}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                />
                <input
                  type="number"
                  name="rating"
                  placeholder="Rating (0-5)"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  min="0"
                  max="5"
                  step="0.1"
                />
                <input
                  type="number"
                  name="latitude"
                  placeholder="Latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  step="0.000001"
                />
                <input
                  type="number"
                  name="longitude"
                  placeholder="Longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  step="0.000001"
                />
              </div>
              <textarea
                name="description"
                placeholder="Description *"
                value={formData.description}
                onChange={handleInputChange}
                className="border px-4 py-2 rounded-lg w-full"
                rows={4}
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {loading ? "Updating..." : "Update Service"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm(false);
                    setEditingServiceId(null);
                    setFormData({
                      name: "",
                      category: "",
                      city: "",
                      description: "",
                      price: "",
                      image_url: "",
                      rating: "",
                      latitude: "",
                      longitude: "",
                    });
                  }}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ADD SERVICE FORM */}
        {showAddForm && (
          <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">
            <h2 className="text-3xl font-bold mb-6">
              Add New Service
            </h2>
            <form onSubmit={handleAddService} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Service Name *"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Category *"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City *"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                />
                <input
                  type="text"
                  name="image_url"
                  placeholder="Image URL"
                  value={formData.image_url}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                />
                <input
                  type="number"
                  name="rating"
                  placeholder="Rating (0-5)"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  min="0"
                  max="5"
                  step="0.1"
                />
                <input
                  type="number"
                  name="latitude"
                  placeholder="Latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  step="0.000001"
                />
                <input
                  type="number"
                  name="longitude"
                  placeholder="Longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  className="border px-4 py-2 rounded-lg"
                  step="0.000001"
                />
              </div>
              <textarea
                name="description"
                placeholder="Description *"
                value={formData.description}
                onChange={handleInputChange}
                className="border px-4 py-2 rounded-lg w-full"
                rows={4}
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                >
                  {loading ? "Adding..." : "Add Service"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ADD SERVICE BUTTON */}
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="mt-10 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-bold"
          >
            + Add New Service
          </button>
        )}

        <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

          <h2 className="text-3xl font-bold mb-6">
            All Users
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  ID
                </th>

                <th className="text-left p-3">
                  Name
                </th>

                <th className="text-left p-3">
                  Email
                </th>

                <th className="text-left p-3">
                  Role
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user.id}
                  className="border-b"
                >

                  <td className="p-3">
                    {user.id}
                  </td>

                  <td className="p-3">
                    {user.name}
                  </td>

                  <td className="p-3">
                    {user.email}
                  </td>

                  <td className="p-3">
                    {user.role}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
        <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

  <h2 className="text-3xl font-bold mb-6">
    All Bookings
  </h2>

  <table className="w-full">

    <thead>

      <tr className="border-b">

        <th className="text-left p-3">
          ID
        </th>

        <th className="text-left p-3">
          User
        </th>

        <th className="text-left p-3">
          Service
        </th>

        <th className="text-left p-3">
          Date
        </th>

        <th className="text-left p-3">
          Time
        </th>

      </tr>

    </thead>

    <tbody>

      {bookings.map((booking: any) => (

        <tr
          key={booking.id}
          className="border-b"
        >

          <td className="p-3">
            {booking.id}
          </td>

          <td className="p-3">
            {booking.name}
          </td>

          <td className="p-3">
            {booking.service_name}
          </td>

          <td className="p-3">
            {booking.booking_date}
          </td>

          <td className="p-3">
            {booking.booking_time}
          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>
<div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

  <h2 className="text-3xl font-bold mb-6">
    All Reviews
  </h2>

  <table className="w-full">

    <thead>

      <tr className="border-b">

        <th className="text-left p-3">
          ID
        </th>

        <th className="text-left p-3">
          User
        </th>

        <th className="text-left p-3">
          Service
        </th>

        <th className="text-left p-3">
          Rating
        </th>

        <th className="text-left p-3">
          Comment
        </th>

      </tr>

    </thead>

    <tbody>

      {reviews.map((review: any) => (

        <tr
          key={review.id}
          className="border-b"
        >

          <td className="p-3">
            {review.id}
          </td>

          <td className="p-3">
            {review.name}
          </td>

          <td className="p-3">
            {review.service_name}
          </td>

          <td className="p-3">
            ⭐ {review.rating}
          </td>

          <td className="p-3">
            {review.comment}
          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>

        <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

          <h2 className="text-3xl font-bold mb-6">
            All Services
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  ID
                </th>

                <th className="text-left p-3">
                  Name
                </th>

                <th className="text-left p-3">
                  Category
                </th>

                <th className="text-left p-3">
                  City
                </th>

                <th className="text-left p-3">
                  Price
                </th>

                <th className="text-left p-3">
                  Rating
                </th>

                <th className="text-left p-3">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {services.map((service: any) => (

                <tr
                  key={service.id}
                  className="border-b"
                >

                  <td className="p-3">
                    {service.id}
                  </td>

                  <td className="p-3">
                    {service.name}
                  </td>

                  <td className="p-3">
                    {service.category}
                  </td>

                  <td className="p-3">
                    {service.city}
                  </td>

                  <td className="p-3">
                    ${service.price || "N/A"}
                  </td>

                  <td className="p-3">
                    ⭐ {service.rating || "0"}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => handleOpenEditForm(service)}
                      className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteService(service.id)}
                      disabled={loading}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:bg-gray-400"
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </main>

  );

}