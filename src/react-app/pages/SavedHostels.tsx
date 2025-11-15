import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Hostel } from "@/shared/types";
import BottomNav from "@/react-app/components/BottomNav";
import { ArrowLeft, MapPin, Heart, Loader2 } from "lucide-react";

export default function SavedHostels() {
  const navigate = useNavigate();
  const [savedHostels, setSavedHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedHostels();
  }, []);

  const fetchSavedHostels = async () => {
    try {
      const response = await fetch("/api/saved-hostels");
      if (response.ok) {
        const data = await response.json();
        setSavedHostels(data);
      }
    } catch (error) {
      console.error("Failed to fetch saved hostels:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (hostelId: number) => {
    try {
      const response = await fetch(`/api/saved-hostels/${hostelId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setSavedHostels((prev) => prev.filter((h) => h.id !== hostelId));
      }
    } catch (error) {
      console.error("Failed to unsave hostel:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#3D7BFF]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] pt-8 pb-6 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-2xl font-bold text-white">Saved Hostels</h1>
          </div>
          <p className="text-blue-100 ml-13">
            {savedHostels.length} hostel{savedHostels.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-6">
        {savedHostels.length > 0 ? (
          <div className="grid gap-4">
            {savedHostels.map((hostel) => (
              <div
                key={hostel.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <div className="flex">
                  <div
                    className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 flex-shrink-0 relative cursor-pointer"
                    onClick={() => navigate(`/hostels/${hostel.id}`)}
                  >
                    {hostel.image_urls && (
                      <img
                        src={JSON.parse(hostel.image_urls)[0]}
                        alt={hostel.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 p-4">
                    <div
                      className="cursor-pointer"
                      onClick={() => navigate(`/hostels/${hostel.id}`)}
                    >
                      <h3 className="font-bold text-gray-900 mb-1">{hostel.name}</h3>
                      <div className="flex items-center text-gray-500 text-sm mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {hostel.address?.split(",")[0] || hostel.city || "Location"}
                      </div>
                      <div>
                        <span className="text-xl font-bold text-[#3D7BFF]">
                          UGX {hostel.price_per_month.toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-sm">/mo</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleUnsave(hostel.id)}
                      className="mt-2 flex items-center gap-1 text-red-500 text-sm font-semibold hover:text-red-600"
                    >
                      <Heart className="w-4 h-4 fill-red-500" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Heart className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Saved Hostels</h3>
            <p className="text-gray-600 mb-6">
              Start exploring and save hostels you're interested in
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-6 py-3 bg-[#3D7BFF] text-white rounded-xl font-semibold"
            >
              Browse Hostels
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
