import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from "@getmocha/users-service/react";
import OnboardingPage from "@/react-app/pages/Onboarding";
import AuthCallbackPage from "@/react-app/pages/AuthCallback";
import DashboardPage from "@/react-app/pages/Dashboard";
import HostelDetailsPage from "@/react-app/pages/HostelDetails";
import RoommateFinder from "@/react-app/pages/RoommateFinder";
import MessagesPage from "@/react-app/pages/Messages";
import ProfilePage from "@/react-app/pages/Profile";
import AdminDashboard from "@/react-app/pages/AdminDashboard";
import AllHostels from "@/react-app/pages/AllHostels";
import SavedHostels from "@/react-app/pages/SavedHostels";
import BookingPage from "@/react-app/pages/BookingPage";
import RoommateProfile from "@/react-app/pages/RoommateProfile";
import CreateRoommateProfile from "@/react-app/pages/CreateRoommateProfile";
import ProtectedRoute from "@/react-app/components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<OnboardingPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hostels/:id"
            element={
              <ProtectedRoute>
                <HostelDetailsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roommates"
            element={
              <ProtectedRoute>
                <RoommateFinder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages/:userId"
            element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/all-hostels"
            element={
              <ProtectedRoute>
                <AllHostels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved-hostels"
            element={
              <ProtectedRoute>
                <SavedHostels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking/:id"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roommate/:userId"
            element={
              <ProtectedRoute>
                <RoommateProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-roommate-profile"
            element={
              <ProtectedRoute>
                <CreateRoommateProfile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
