import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from "./pages/SignUp";
import ProtectedRoute from "./hoc/withAuth";
import Login from "./pages/Login";
import UserDashboard from "./pages/userDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AddUser from "./pages/AddUser";
import AddStore from "./pages/AddStore";
import StoreOwnerDashboard from "./pages/StoreOwnerDashboard";
import UpdatePassword from "./pages/UpdatedPassword";
function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/signup"
          element={
            <ProtectedRoute isPublic={true}>
              <SignUp />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <ProtectedRoute isPublic={true}>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute isPublic={false}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute isPublic={false}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/owner"
          element={
            <ProtectedRoute isPublic={false}>
              <StoreOwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/user"
          element={
            <ProtectedRoute isPublic={false}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-users"
          element={
            <ProtectedRoute isPublic={false}>
              <AddUser />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-stores"
          element={
            <ProtectedRoute isPublic={false}>
              <AddStore />
            </ProtectedRoute>
          }
        />
        <Route
          path="/update-password"
          element={
            <ProtectedRoute isPublic={false}>
              <UpdatePassword />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
