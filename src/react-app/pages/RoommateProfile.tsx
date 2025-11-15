import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { UserProfile } from "@/shared/types";
import { ArrowLeft, GraduationCap, MessageCircle, User, Heart, X } from "lucide-react";

export default function RoommateProfile() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/profile?user_id=${userId}`);
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async (status: "matched" | "rejected") => {
    try {
      await fetch("/api/roommates/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id_2: userId,
          status,
        }),
      });

      if (status === "matched") {
        navigate(`/messages/${userId}`);
      } else {
        navigate("/roommates");
      }
    } catch (error) {
      console.error("Failed to record match:", error);
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="relative">
        <div className="h-80 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] flex items-center justify-center">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.name || "Profile"}
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-32 h-32 text-white/50" strokeWidth={1.5} />
          )}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {profile.name || "Anonymous"}
              {profile.age && (
                <span className="text-gray-500">, {profile.age}</span>
              )}
            </h1>
            
            {profile.gender && (
              <p className="text-gray-600 mb-2">{profile.gender}</p>
            )}

            {profile.campus && (
              <div className="flex items-center text-gray-600 mb-3">
                <GraduationCap className="w-4 h-4 mr-2" />
                {profile.campus}
              </div>
            )}
          </div>

          {profile.bio && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-2">About</h3>
              <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-6">
            {profile.personality && (
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="text-xs text-gray-500 mb-1">Personality</div>
                <div className="font-semibold text-gray-700">
                  {profile.personality}
                </div>
              </div>
            )}
            
            {profile.habits && (
              <div className="bg-green-50 rounded-xl p-4">
                <div className="text-xs text-gray-500 mb-1">Habits</div>
                <div className="font-semibold text-gray-700">
                  {profile.habits}
                </div>
              </div>
            )}
          </div>

          {profile.preferences && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-2">Preferences</h3>
              <p className="text-gray-700">{profile.preferences}</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => handleMatch("rejected")}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-red-100"
          >
            <X className="w-8 h-8 text-red-500" strokeWidth={2.5} />
          </button>
          
          <button
            onClick={() => navigate(`/messages/${userId}`)}
            className="w-20 h-20 bg-[#3D7BFF] rounded-full flex items-center justify-center shadow-lg shadow-blue-200 hover:shadow-xl transition-all hover:scale-110"
          >
            <MessageCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
          </button>
          
          <button
            onClick={() => handleMatch("matched")}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-green-100"
          >
            <Heart className="w-8 h-8 text-green-500" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
