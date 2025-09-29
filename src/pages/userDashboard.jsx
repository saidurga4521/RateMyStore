import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getStores } from "../services/store";
import { submitRating } from "../services/rating";
import { motion } from "framer-motion";

const UserDashboard = () => {
  const user = useSelector((state) => state.user);
  const [stores, setStores] = useState([]);
  const [userRatings, setUserRatings] = useState({}); // store user's rating per store
  const [loadingRatings, setLoadingRatings] = useState({});

  async function fetchStores() {
    try {
      const response = await getStores();
      setStores(response.data.data);
    } catch (error) {
      console.log("the error", error.message);
    }
  }

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingChange = (storeId, value) => {
    setUserRatings((prev) => ({ ...prev, [storeId]: value }));
  };

  const handleSubmitRating = async (storeId) => {
    const rating = userRatings[storeId];
    if (!rating || rating < 1 || rating > 5) {
      return;
    }
    setLoadingRatings((prev) => ({ ...prev, [storeId]: true }));
    setUserRatings((prev) => ({ ...prev, [storeId]: "" }));

    setLoadingRatings((prev) => ({ ...prev, [storeId]: false }));
    console.log("the payload r", { rating, storeId: String(storeId) });
    try {
      await submitRating({ storeId: String(storeId), rating });
      setLoadingRatings((prev) => ({ ...prev, [storeId]: false }));
      fetchStores(); // refresh store data to show updated average rating
    } catch (error) {
      console.log("Error submitting rating:", error.message);
      setLoadingRatings((prev) => ({ ...prev, [storeId]: false }));
    }
  };

  return (
    <motion.div
      className="p-6 min-h-screen bg-gradient-to-br from-blue-50 to-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="text-3xl md:text-4xl font-extrabold mb-6 text-gray-800"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        👋 Welcome, <span className="text-blue-600">{user.name}</span>
      </motion.h1>

      <motion.h2
        className="text-2xl md:text-3xl font-semibold mb-6 text-gray-700"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Available Stores
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map((store, index) => {
          const rating = userRatings[store.id] || "";

          return (
            <motion.div
              key={store.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <h3 className="font-bold text-xl text-gray-800 mb-2">
                {store.name}
              </h3>
              <p className="mb-1 text-gray-600">
                📍 <span className="font-medium">{store.address}</span>
              </p>
              <p className="mb-1 text-gray-600">
                ⭐ Average Rating:{" "}
                <span className="font-semibold text-yellow-500">
                  {store.averageRating || "N/A"}
                </span>
              </p>

              <div className="mb-4">
                <label className="block text-gray-700 mb-1">
                  Your Rating (1-5):
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={rating}
                  onChange={(e) => handleRatingChange(store.id, e.target.value)}
                  className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <motion.button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-md transition disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSubmitRating(store.id)}
                disabled={loadingRatings[store.id] || !userRatings[store.id]}
              >
                {loadingRatings[store.id] ? "Submitting..." : "Submit Rating"}
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default UserDashboard;
