// src/pages/AddStore.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { addStore } from "../services/store";

// Zod validation schema
const storeSchema = z.object({
  name: z.string().min(2, "Store name is required"),
  address: z.string().min(2, "Location is required"),
  email: z.string().email("Invalid email"),
  ownerId: z.string().min(1, "Owner is required"),
});

const AddStore = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(storeSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await addStore(data);
      console.log("Store added:", response.data);
      reset();
    } catch (error) {
      console.error("Error adding store:", error.message);
    }
  };

  return (
    <motion.div
      className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
      >
        <h2 className="text-3xl font-extrabold text-green-700 text-center mb-6">
          Add Store
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Store Name */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Store Name
            </label>
            <input
              type="text"
              {...register("name")}
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              placeholder="Enter store name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Location
            </label>
            <input
              type="text"
              {...register("address")}
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              placeholder="Enter store location"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              placeholder="Enter store email"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Store Owner ID */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Store Owner ID
            </label>
            <input
              type="text"
              {...register("ownerId")}
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              placeholder="Enter store owner's user ID"
            />
            {errors.ownerId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.ownerId.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-green-600 transition-all disabled:opacity-70"
            whileTap={{ scale: 0.95 }}
          >
            {isSubmitting ? "Adding..." : "Add Store"}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AddStore;
