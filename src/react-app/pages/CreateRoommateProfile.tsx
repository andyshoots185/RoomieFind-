import { useState } from "react";
import { useNavigate } from "react-router";
import { useProfile } from "@/react-app/hooks/useProfile";
import { ArrowLeft, User } from "lucide-react";

export default function CreateRoommateProfile() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useProfile();
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    age: profile?.age?.toString() || "",
    gender: profile?.gender || "",
    campus: profile?.campus || "",
    bio: profile?.bio || "",
    personality: profile?.personality || "",
    habits: profile?.habits || "",
    preferences: profile?.preferences || "",
    avatar_url: profile?.avatar_url || "",
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    
    const updates: any = {
      name: formData.name,
      age: Number(formData.age) || undefined,
      gender: formData.gender || undefined,
      campus: formData.campus || undefined,
      bio: formData.bio || undefined,
      personality: formData.personality || undefined,
      habits: formData.habits || undefined,
      preferences: formData.preferences || undefined,
      avatar_url: formData.avatar_url || undefined,
    };

    const success = await updateProfile(updates);
    setSaving(false);
    
    if (success) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] pt-12 pb-8 px-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white mb-2">
            Create Roommate Profile
          </h1>
          <p className="text-blue-100">
            Share information to help others find you
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <div className="mb-6">
            <label className="text-sm text-gray-500 mb-2 block">
              Profile Picture URL
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-full flex items-center justify-center flex-shrink-0">
                {formData.avatar_url ? (
                  <img
                    src={formData.avatar_url}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-white" />
                )}
              </div>
              <input
                type="text"
                value={formData.avatar_url}
                onChange={(e) =>
                  setFormData({ ...formData, avatar_url: e.target.value })
                }
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Enter a URL to your profile picture or use your Google profile picture
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Age *</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500 mb-1 block">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Campus *</label>
              <input
                type="text"
                value={formData.campus}
                onChange={(e) =>
                  setFormData({ ...formData, campus: e.target.value })
                }
                placeholder="e.g., Makerere University"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                About Me *
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                rows={4}
                placeholder="Tell others about yourself..."
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20 resize-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Personality
              </label>
              <input
                type="text"
                value={formData.personality}
                onChange={(e) =>
                  setFormData({ ...formData, personality: e.target.value })
                }
                placeholder="e.g., Outgoing, Friendly, Quiet"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Habits & Lifestyle
              </label>
              <input
                type="text"
                value={formData.habits}
                onChange={(e) =>
                  setFormData({ ...formData, habits: e.target.value })
                }
                placeholder="e.g., Early riser, Clean, Non-smoker"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Roommate Preferences
              </label>
              <textarea
                value={formData.preferences}
                onChange={(e) =>
                  setFormData({ ...formData, preferences: e.target.value })
                }
                rows={3}
                placeholder="What are you looking for in a roommate?"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20 resize-none"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving || !formData.name || !formData.age || !formData.campus || !formData.bio}
          className="w-full bg-[#3D7BFF] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Fields marked with * are required
        </p>
      </div>
    </div>
  );
}
