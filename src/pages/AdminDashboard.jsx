import React, { useEffect, useState } from "react";
import { getStats, getAllUsers } from "../services/user";
import { getStores } from "../services/store";
import Table from "../components/Table";
import { motion } from "framer-motion";

const AdminDashboard = () => {
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const columns1 = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Role", accessor: "role" },
    { header: "Email", accessor: "email" },
  ];

  const columns2 = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ];

  const fetchStats = async () => {
    try {
      const response = await getStats();
      const statsObj = {
        totalUsers: response.data.data.totalUsers,
        totalStores: response.data.data.totalStores,
        totalRatings: response.data.data.totalRatings,
      };
      setStats(statsObj);
    } catch (error) {
      console.log("Stats error:", error.message);
    }
  };

  const fetchStores = async () => {
    try {
      const response = await getStores();
      setStores(response.data.data);
      console.log("response", response.data.data);
    } catch (error) {
      console.log("Stores error:", error.message);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response.data.data);
    } catch (error) {
      console.log("Users error:", error.message);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchStores();
    fetchUsers();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold mb-8 text-gray-800"
      >
        Admin Dashboard
      </motion.h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {[
          {
            title: "Total Users",
            value: stats.totalUsers,
            color: "bg-blue-500",
          },
          {
            title: "Total Stores",
            value: stats.totalStores,
            color: "bg-green-500",
          },
          {
            title: "Total Ratings",
            value: stats.totalRatings,
            color: "bg-purple-500",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className={`${item.color} text-white p-6 rounded-2xl shadow-lg text-center`}
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Stores List */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Stores List
        </h2>
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <Table data={stores} columns={columns2} title="Stores" type="store" />
        </div>
      </motion.div>

      {/* Users List */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-10"
      >
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Users List
        </h2>
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <Table data={users} columns={columns1} title="Users" type="user" />
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
