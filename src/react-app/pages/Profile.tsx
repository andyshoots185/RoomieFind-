import { useState } from "react";
import { useAuth } from "@getmocha/users-service/react";
import { useProfile } from "@/react-app/hooks/useProfile";
import { useNavigate } from "react-router";
import BottomNav from "@/react-app/components/BottomNav";
import {
  User,
  GraduationCap,
  Phone,
  Edit2,
  Heart,
  LogOut,
  Shield,
} from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  const { profile, updateProfile } = useProfile();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    age: profile?.age || "",
    campus: profile?.campus || "",
    bio: profile?.bio || "",
    phone: profile?.phone || "",
    gender: profile?.gender || "",
    personality: profile?.personality || "",
    habits: profile?.habits || "",
  });

  const handleSave = async () => {
    const updates: any = {};
    if (formData.name) updates.name = formData.name;
    if (formData.age) updates.age = Number(formData.age);
    if (formData.campus) updates.campus = formData.campus;
    if (formData.bio) updates.bio = formData.bio;
    if (formData.phone) updates.phone = formData.phone;
    if (formData.gender) updates.gender = formData.gender;
    if (formData.personality) updates.personality = formData.personality;
    if (formData.habits) updates.habits = formData.habits;

    const success = await updateProfile(updates);
    if (success) {
      setIsEditing(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] pt-12 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
            {profile?.avatar_url || user?.google_user_data?.picture ? (
              <img
                src={profile?.avatar_url || user?.google_user_data?.picture || ""}
                alt={profile?.name || "Profile"}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User className="w-12 h-12 text-[#3D7BFF]" />
            )}
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            {profile?.name || user?.google_user_data?.name || "User"}
          </h1>
          <p className="text-blue-100">
            {profile?.role === "student"
              ? "Student"
              : profile?.role === "landlord"
              ? "Landlord"
              : profile?.role === "admin"
              ? "Admin"
              : "User"}
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-12">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Personal Information
            </h2>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="flex items-center gap-2 px-4 py-2 bg-[#3D7BFF] text-white rounded-xl font-semibold text-sm hover:bg-[#3367E6] transition-colors"
            >
              {isEditing ? (
                "Save"
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  Edit
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                />
              ) : (
                <div className="text-gray-900 font-medium">
                  {profile?.name || "Not set"}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Age</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                  />
                ) : (
                  <div className="text-gray-900 font-medium">
                    {profile?.age || "Not set"}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm text-gray-500 mb-1 block">Gender</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                  />
                ) : (
                  <div className="text-gray-900 font-medium">
                    {profile?.gender || "Not set"}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Campus
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.campus}
                  onChange={(e) =>
                    setFormData({ ...formData, campus: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                />
              ) : (
                <div className="text-gray-900 font-medium">
                  {profile?.campus || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                />
              ) : (
                <div className="text-gray-900 font-medium">
                  {profile?.phone || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Bio</label>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20 resize-none"
                />
              ) : (
                <div className="text-gray-900 font-medium">
                  {profile?.bio || "Not set"}
                </div>
              )}
            </div>

            {profile?.role === "student" && (
              <>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">
                    Personality
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.personality}
                      onChange={(e) =>
                        setFormData({ ...formData, personality: e.target.value })
                      }
                      placeholder="e.g., Outgoing, Quiet, Friendly"
                      className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                    />
                  ) : (
                    <div className="text-gray-900 font-medium">
                      {profile?.personality || "Not set"}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Habits</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.habits}
                      onChange={(e) =>
                        setFormData({ ...formData, habits: e.target.value })
                      }
                      placeholder="e.g., Early riser, Clean, Non-smoker"
                      className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                    />
                  ) : (
                    <div className="text-gray-900 font-medium">
                      {profile?.habits || "Not set"}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {profile?.role === "student" && (
          <div className="bg-white rounded-3xl shadow-lg p-6 mb-4">
            <button
              onClick={() => navigate("/saved-hostels")}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-xl transition-colors mb-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-500" />
                </div>
                <span className="font-semibold text-gray-900">Saved Hostels</span>
              </div>
              <div className="text-gray-400">›</div>
            </button>
            <button
              onClick={() => navigate("/create-roommate-profile")}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-500" />
                </div>
                <span className="font-semibold text-gray-900">
                  {profile?.bio ? "Edit Roommate Profile" : "Create Roommate Profile"}
                </span>
              </div>
              <div className="text-gray-400">›</div>
            </button>
          </div>
        )}

        {profile?.role === "admin" && (
          <div className="bg-white rounded-3xl shadow-lg p-6 mb-4">
            <button
              onClick={() => navigate("/admin")}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-500" />
                </div>
                <span className="font-semibold text-gray-900">Admin Dashboard</span>
              </div>
              <div className="text-gray-400">›</div>
            </button>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <LogOut className="w-5 h-5 text-gray-600" />
              </div>
              <span className="font-semibold text-gray-900">Log Out</span>
            </div>
            <div className="text-gray-400">›</div>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
