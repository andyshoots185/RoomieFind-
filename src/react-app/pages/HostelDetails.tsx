import { useParams, useNavigate } from "react-router";
import { useHostel } from "@/react-app/hooks/useHostels";
import { useState, useEffect } from "react";
import { Review, UserProfile } from "@/shared/types";
import HostelMap from "@/react-app/components/HostelMap";
import {
  ArrowLeft,
  MapPin,
  Star,
  Wifi,
  Shield,
  Home,
  Users,
  Heart,
  Share2,
  Navigation,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function HostelDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hostel, loading } = useHostel(id!);
  const [reviews, setReviews] = useState<Review[]>([]);
  
  const [isSaved, setIsSaved] = useState(false);
  const [landlordProfile, setLandlordProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/hostels/${id}/reviews`)
        .then((res) => res.json())
        .then((data) => setReviews(data))
        .catch(console.error);

      checkIfSaved();
    }
  }, [id]);

  useEffect(() => {
    if (hostel) {
      fetchLandlordProfile();
    }
  }, [hostel]);

  const fetchLandlordProfile = async () => {
    if (!hostel) return;
    try {
      const response = await fetch(`/api/profile?user_id=${hostel.landlord_id}`);
      if (response.ok) {
        const data = await response.json();
        setLandlordProfile(data);
      }
    } catch (error) {
      console.error("Failed to fetch landlord profile:", error);
    }
  };

  const checkIfSaved = async () => {
    try {
      const response = await fetch("/api/saved-hostels");
      if (response.ok) {
        const savedHostels = await response.json();
        setIsSaved(savedHostels.some((h: any) => h.id === Number(id)));
      }
    } catch (error) {
      console.error("Failed to check saved status:", error);
    }
  };

  const handleToggleSave = async () => {
    try {
      if (isSaved) {
        const response = await fetch(`/api/saved-hostels/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          setIsSaved(false);
        }
      } else {
        const response = await fetch("/api/saved-hostels", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ hostel_id: Number(id) }),
        });
        if (response.ok) {
          setIsSaved(true);
        }
      }
    } catch (error) {
      console.error("Failed to toggle save:", error);
    }
  };

  const handleBooking = () => {
    navigate(`/booking/${id}`);
  };

  const handleChatWithLandlord = () => {
    if (hostel) {
      navigate(`/messages/${hostel.landlord_id}`);
    }
  };

  if (loading || !hostel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  const amenities = hostel.amenities ? JSON.parse(hostel.amenities) : [];
  const images = hostel.image_urls ? JSON.parse(hostel.image_urls) : [];
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0";

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="relative">
        <div className="h-80 bg-gradient-to-br from-blue-100 to-indigo-100">
          {images.length > 0 && (
            <img
              src={images[0]}
              alt={hostel.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleToggleSave}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <Heart
                className={`w-5 h-5 ${
                  isSaved ? "text-red-500 fill-red-500" : "text-gray-700"
                }`}
              />
            </button>
          </div>
        </div>

        <button
          onClick={handleChatWithLandlord}
          className="absolute bottom-4 right-4 bg-[#3D7BFF] text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-[#3367E6] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Chat with Landlord
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {hostel.name}
              </h1>
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                {hostel.address || hostel.city}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#3D7BFF]">
                UGX {hostel.price_per_month.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">per month</div>
            </div>
          </div>

          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{avgRating}</span>
              <span className="text-gray-500 text-sm">({reviews.length})</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Home className="w-5 h-5" />
              <span>{hostel.total_rooms || 0} rooms</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-5 h-5" />
              <span>{hostel.available_rooms || 0} available</span>
            </div>
          </div>

          {landlordProfile && (
            <div className="mb-6 p-4 bg-gray-50 rounded-2xl">
              <h3 className="font-bold text-gray-900 mb-3">Landlord Contact</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-4 h-4 text-[#3D7BFF]" />
                  <span className="font-medium">{landlordProfile.name || "Landlord"}</span>
                </div>
                {landlordProfile.phone && (
                  <a
                    href={`tel:${landlordProfile.phone}`}
                    className="flex items-center gap-2 text-[#3D7BFF] hover:underline"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{landlordProfile.phone}</span>
                  </a>
                )}
                <button
                  onClick={handleChatWithLandlord}
                  className="flex items-center gap-2 text-[#3D7BFF] hover:underline font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          )}

          <div className="mb-6">
            <h2 className="font-bold text-gray-900 mb-3">Amenities</h2>
            <div className="grid grid-cols-2 gap-3">
              {amenities.length > 0 ? (
                amenities.map((amenity: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-xl p-3"
                  >
                    <div className="w-5 h-5 bg-[#3D7BFF] rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                    <span className="text-sm font-medium">{amenity}</span>
                  </div>
                ))
              ) : (
                <>
                  <div className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-xl p-3">
                    <Wifi className="w-5 h-5 text-[#3D7BFF]" />
                    <span className="text-sm font-medium">Wi-Fi</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-xl p-3">
                    <Shield className="w-5 h-5 text-[#3D7BFF]" />
                    <span className="text-sm font-medium">Security</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {hostel.description && (
            <div className="mb-6">
              <h2 className="font-bold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">{hostel.description}</p>
            </div>
          )}

          {hostel.latitude && hostel.longitude && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-gray-900">Location & Directions</h2>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${hostel.latitude},${hostel.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[#3D7BFF] font-semibold text-sm hover:underline"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
              <HostelMap
                latitude={hostel.latitude}
                longitude={hostel.longitude}
                name={hostel.name}
                address={hostel.address || undefined}
              />
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Reviews ({reviews.length})</h2>
          
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {review.comment && (
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No reviews yet</p>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleBooking}
            className="w-full bg-[#3D7BFF] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-all"
          >
            Book Room
          </button>
        </div>
      </div>
    </div>
  );
}
