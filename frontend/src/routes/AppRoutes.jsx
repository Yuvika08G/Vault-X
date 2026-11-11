import { BrowserRouter, Routes, Route } from "react-router-dom";
import Documents from "../pages/documents/Documents";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import Upload from "../pages/documents/Upload";
import DocumentDetails from "../pages/documents/DocumentDetails";
import Profile from "../pages/profile/Profile";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/documents/:id" element={<DocumentDetails />} />
          <Route path="/documents" element={<Documents />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;