import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getRatings, getStores } from "../services/store";
import { motion } from "framer-motion";

const StoreOwnerDashboard = () => {
  const { user } = useSelector((state) => state.user);
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [myStore, setMyStore] = useState(null);

  async function fetchStores() {
    try {
      const response = await getStores();
      setStores(response.data.data);
    } catch (error) {
      console.log("the error", error.message);
    }
  }

  async function fetchRatings() {
    try {
      const response = await getRatings();
      setRatings(response.data.data); // store all ratings
    } catch (error) {
      console.log("the error", error.message);
    }
  }

  useEffect(() => {
    fetchStores();
    fetchRatings();
  }, []);

  useEffect(() => {
    if (stores.length > 0 && user?.payload?.userId) {
      const store = stores.find((s) => s.ownerId === user.payload.userId);
      setMyStore(store || null);
    }
  }, [stores, user]);

  const storeRatings = myStore
    ? ratings.find((r) => r.id === myStore.id)?.Ratings || []
    : [];

  const averageRating =
    storeRatings.length > 0
      ? (
          storeRatings.reduce((acc, r) => acc + r.rating, 0) /
          storeRatings.length
        ).toFixed(1)
      : "No ratings yet";

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-8 text-gray-800"
      >
        Store Owner Dashboard
      </motion.h1>

      {myStore ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow-lg rounded-2xl p-6 md:p-8 max-w-3xl mx-auto space-y-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {myStore.name}
              </h2>
              <p className="text-gray-600 mt-1">Address: {myStore.address}</p>
              <p className="text-gray-600 mt-1">Email: {myStore.email}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-yellow-500">
                ⭐ {averageRating}
              </p>
              <p className="text-gray-500 mt-1 text-sm">
                {storeRatings.length} user(s) rated
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
              Owner Details
            </h3>
            <p className="text-gray-600">Name: {myStore.owner?.name}</p>
            <p className="text-gray-600">Email: {myStore.owner?.email}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
              Users who rated your store:
            </h3>
            {storeRatings.length > 0 ? (
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {storeRatings.map((r) => (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white p-3 rounded shadow hover:bg-gray-100 flex justify-between items-center"
                  >
                    <span className="font-medium text-gray-800">
                      {r.User?.name}
                    </span>
                    <span className="text-yellow-500 font-semibold">
                      ⭐ {r.rating}
                    </span>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No ratings yet.</p>
            )}
          </div>
        </motion.div>
      ) : (
        <p className="text-center text-gray-500 text-lg mt-20">
          You don’t have a store assigned yet.
        </p>
      )}
    </div>
  );
};

export default StoreOwnerDashboard;
