import { useHostels } from "@/react-app/hooks/useHostels";
import { useNavigate } from "react-router";
import { useState } from "react";
import BottomNav from "@/react-app/components/BottomNav";
import { Search, MapPin, ArrowLeft, Loader2 } from "lucide-react";

export default function AllHostels() {
  const { hostels, loading } = useHostels();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredHostels = hostels.filter((hostel) => {
    const query = searchQuery.toLowerCase();
    return (
      hostel.name.toLowerCase().includes(query) ||
      hostel.city?.toLowerCase().includes(query) ||
      hostel.address?.toLowerCase().includes(query)
    );
  });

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
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-2xl font-bold text-white">All Hostels</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-4">
            <div className="flex items-center gap-3 text-gray-500">
              <Search className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-gray-700"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-6">
        <p className="text-gray-600 mb-4">
          {filteredHostels.length} hostel{filteredHostels.length !== 1 ? "s" : ""} available
        </p>

        <div className="grid gap-4">
          {filteredHostels.map((hostel) => (
            <div
              key={hostel.id}
              onClick={() => navigate(`/hostels/${hostel.id}`)}
              className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="flex">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 flex-shrink-0 relative">
                  {hostel.image_urls && (
                    <img
                      src={JSON.parse(hostel.image_urls)[0]}
                      alt={hostel.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1 p-4">
                  <h3 className="font-bold text-gray-900 mb-1">{hostel.name}</h3>
                  <div className="flex items-center text-gray-500 text-sm mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {hostel.address?.split(",")[0] || hostel.city || "Location"}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-[#3D7BFF]">
                        UGX {hostel.price_per_month.toLocaleString()}
                      </span>
                      <span className="text-gray-500 text-sm">/mo</span>
                    </div>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {hostel.available_rooms} available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHostels.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Hostels Found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
