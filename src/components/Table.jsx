// src/components/Table.jsx
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Table = ({ data, columns, title }) => {
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("all");

  // 🔍 Filtering + Search
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      if (!search) return true;
      if (filterBy === "all") {
        return columns.some((col) =>
          String(row[col.accessor] || "")
            .toLowerCase()
            .includes(search.toLowerCase())
        );
      }
      return String(row[filterBy] || "")
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [data, search, filterBy, columns]);

  return (
    <div className="">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>

        {/* Search + Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-64"
          />
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="all">All</option>
            {columns.map((col) => (
              <option key={col.accessor} value={col.accessor}>
                {col.header}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredData && filteredData.length > 0 ? (
                filteredData.map((row, rowIndex) => (
                  <motion.tr
                    key={rowIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`transition-colors duration-200 ${
                      rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    {columns.map((col, colIndex) => (
                      <td
                        key={colIndex}
                        className="px-6 py-3 text-sm text-gray-700 border-b"
                      >
                        {row[col.accessor]}
                      </td>
                    ))}
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-6 py-3 text-center text-gray-500"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
