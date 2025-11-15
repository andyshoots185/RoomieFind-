import { useAuth } from "@getmocha/users-service/react";
import { useProfile } from "@/react-app/hooks/useProfile";
import { useHostels } from "@/react-app/hooks/useHostels";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import BottomNav from "@/react-app/components/BottomNav";
import { UserProfile } from "@/shared/types";
import { Search, MapPin, Heart, ChevronRight, User, Plus } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { profile, loading: profileLoading, createProfile } = useProfile();
  const { hostels } = useHostels();
  const navigate = useNavigate();
  const [showRoleSetup, setShowRoleSetup] = useState(false);
  const [roommateProfiles, setRoommateProfiles] = useState<UserProfile[]>([]);

  useEffect(() => {
    if (!profileLoading && !profile && user) {
      setShowRoleSetup(true);
    }
  }, [profile, profileLoading, user]);

  useEffect(() => {
    if (profile?.role === "student") {
      fetchRoommateProfiles();
    }
  }, [profile]);

  const fetchRoommateProfiles = async () => {
    try {
      const response = await fetch("/api/roommates/featured");
      if (response.ok) {
        const data = await response.json();
        setRoommateProfiles(data);
      }
    } catch (error) {
      console.error("Failed to fetch roommate profiles:", error);
    }
  };

  const handleRoleSelect = async (role: "student" | "landlord") => {
    const name = user?.google_user_data?.name || "";
    await createProfile({ role, name });
    setShowRoleSetup(false);
  };

  if (showRoleSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Welcome to RoomieFind!
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            Tell us how you'll be using the app
          </p>
          
          <div className="space-y-4">
            <button
              onClick={() => handleRoleSelect("student")}
              className="w-full bg-[#3D7BFF] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-all"
            >
              I'm a Student
            </button>
            
            <button
              onClick={() => handleRoleSelect("landlord")}
              className="w-full bg-white text-gray-700 py-4 rounded-2xl font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 transition-all"
            >
              I'm a Landlord
            </button>
          </div>
        </div>
      </div>
    );
  }

  const featuredHostels = hostels.slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] pt-12 pb-8 px-4 rounded-b-3xl shadow-lg">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-2">
            Welcome back, {profile?.name || user?.google_user_data?.given_name || "there"}! 👋
          </h1>
          <p className="text-blue-100">
            {profile?.role === "student" ? "Find your perfect accommodation" : "Manage your properties"}
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6">
          <div className="flex items-center gap-3 text-gray-500">
            <Search className="w-5 h-5" />
            <input
              type="text"
              placeholder="Search for hostels, locations..."
              className="flex-1 outline-none text-gray-700"
              onClick={() => navigate("/roommates")}
            />
          </div>
        </div>

        {profile?.role === "student" && (
          <>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Featured Hostels</h2>
                <button
                  onClick={() => navigate("/all-hostels")}
                  className="text-[#3D7BFF] font-semibold text-sm hover:underline"
                >
                  View All
                </button>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {featuredHostels.map((hostel) => (
                  <div
                    key={hostel.id}
                    onClick={() => navigate(`/hostels/${hostel.id}`)}
                    className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 relative">
                      {hostel.image_urls && (
                        <img
                          src={JSON.parse(hostel.image_urls)[0]}
                          alt={hostel.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                        <Heart className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-1">{hostel.name}</h3>
                      <div className="flex items-center text-gray-500 text-sm mb-3">
                        <MapPin className="w-4 h-4 mr-1" />
                        {hostel.address?.split(',')[0] || hostel.city || "Location"}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-[#3D7BFF]">
                            UGX {hostel.price_per_month.toLocaleString()}
                          </span>
                          <span className="text-gray-500 text-sm">/mo</span>
                        </div>
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {hostel.available_rooms} rooms
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Roommate Profiles</h2>
                <button
                  onClick={() => navigate("/roommates")}
                  className="text-[#3D7BFF] font-semibold text-sm flex items-center gap-1"
                >
                  Browse All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              {profile?.bio ? (
                <div className="space-y-3">
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {roommateProfiles.slice(0, 5).map((roommateProfile) => (
                      <div
                        key={roommateProfile.id}
                        onClick={() => navigate(`/roommate/${roommateProfile.mocha_user_id}`)}
                        className="flex-shrink-0 w-40 bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                      >
                        <div className="h-48 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] flex items-center justify-center">
                          {roommateProfile.avatar_url ? (
                            <img
                              src={roommateProfile.avatar_url}
                              alt={roommateProfile.name || "Profile"}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-16 h-16 text-white/50" />
                          )}
                        </div>
                        <div className="p-3">
                          <h3 className="font-bold text-gray-900 text-sm mb-1 truncate">
                            {roommateProfile.name || "Anonymous"}
                          </h3>
                          <p className="text-xs text-gray-500 truncate">
                            {roommateProfile.campus || "Student"}
                          </p>
                          {roommateProfile.age && (
                            <p className="text-xs text-gray-400 mt-1">
                              {roommateProfile.age} years old
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div
                    onClick={() => navigate("/roommates")}
                    className="bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-2xl p-4 text-white cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold mb-1">Swipe to Match</h3>
                        <p className="text-blue-100 text-sm">
                          Find your perfect roommate
                        </p>
                      </div>
                      <ChevronRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Plus className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    Create Your Roommate Profile
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Let others know about you and find the perfect roommate
                  </p>
                  <button
                    onClick={() => navigate("/create-roommate-profile")}
                    className="w-full bg-[#3D7BFF] text-white py-3 rounded-xl font-semibold"
                  >
                    Create Profile
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {profile?.role === "landlord" && (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Properties</h2>
            <p className="text-gray-600 mb-4">
              You haven't listed any properties yet.
            </p>
            <button className="w-full bg-[#3D7BFF] text-white py-3 rounded-xl font-semibold">
              Add Your First Property
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
