import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { UserProfile } from "@/shared/types";
import BottomNav from "@/react-app/components/BottomNav";
import { X, Heart, GraduationCap, User } from "lucide-react";

export default function RoommateFinder() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPotentialRoommates();
  }, []);

  const fetchPotentialRoommates = async () => {
    try {
      const response = await fetch("/api/roommates/potential");
      if (response.ok) {
        const data = await response.json();
        setProfiles(data);
      }
    } catch (error) {
      console.error("Failed to fetch potential roommates:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (status: "matched" | "rejected") => {
    if (currentIndex >= profiles.length) return;

    const currentProfile = profiles[currentIndex];

    try {
      await fetch("/api/roommates/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id_2: currentProfile.mocha_user_id,
          status,
        }),
      });

      setCurrentIndex((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to record match:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading profiles...</div>
      </div>
    );
  }

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Find Roommates</h1>
        <p className="text-gray-600 mb-8">
          Swipe right to match, left to pass
        </p>

        {currentProfile ? (
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div 
                onClick={() => navigate(`/roommate/${currentProfile.mocha_user_id}`)}
                className="h-96 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] flex items-center justify-center relative cursor-pointer"
              >
                {currentProfile.avatar_url ? (
                  <img
                    src={currentProfile.avatar_url}
                    alt={currentProfile.name || "Profile"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-32 h-32 text-white/50" strokeWidth={1.5} />
                )}
                
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-700">
                    {profiles.length - currentIndex} left
                  </span>
                </div>
              </div>

              <div 
                onClick={() => navigate(`/roommate/${currentProfile.mocha_user_id}`)}
                className="p-6 cursor-pointer"
              >
                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {currentProfile.name || "Anonymous"}
                    {currentProfile.age && (
                      <span className="text-gray-500">, {currentProfile.age}</span>
                    )}
                  </h2>
                  
                  {currentProfile.campus && (
                    <div className="flex items-center text-gray-600 mb-2">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      {currentProfile.campus}
                    </div>
                  )}
                </div>

                {currentProfile.bio && (
                  <div className="mb-4">
                    <p className="text-gray-700 leading-relaxed">{currentProfile.bio}</p>
                  </div>
                )}

                {(currentProfile.personality || currentProfile.habits) && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {currentProfile.personality && (
                      <div className="bg-blue-50 rounded-xl p-3">
                        <div className="text-xs text-gray-500 mb-1">Personality</div>
                        <div className="text-sm font-semibold text-gray-700">
                          {currentProfile.personality}
                        </div>
                      </div>
                    )}
                    {currentProfile.habits && (
                      <div className="bg-green-50 rounded-xl p-3">
                        <div className="text-xs text-gray-500 mb-1">Habits</div>
                        <div className="text-sm font-semibold text-gray-700">
                          {currentProfile.habits}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                onClick={() => handleSwipe("rejected")}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-red-100"
              >
                <X className="w-8 h-8 text-red-500" strokeWidth={2.5} />
              </button>
              
              <button
                onClick={() => handleSwipe("matched")}
                className="w-20 h-20 bg-[#3D7BFF] rounded-full flex items-center justify-center shadow-lg shadow-blue-200 hover:shadow-xl transition-all hover:scale-110"
              >
                <Heart className="w-10 h-10 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Heart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No More Profiles
            </h3>
            <p className="text-gray-600 mb-6">
              Check back later for more potential roommates!
            </p>
            <button
              onClick={() => {
                setCurrentIndex(0);
                fetchPotentialRoommates();
              }}
              className="px-6 py-3 bg-[#3D7BFF] text-white rounded-xl font-semibold"
            >
              Refresh
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
