import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useProfile } from "@/react-app/hooks/useProfile";
import BottomNav from "@/react-app/components/BottomNav";
import { Calendar, Star, TrendingUp, Users, Building } from "lucide-react";

interface Stats {
  hostels: number;
  bookings: number;
  avgRating: number;
}

export default function AdminDashboard() {
  const { profile } = useProfile();
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({ hostels: 0, bookings: 0, avgRating: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile && profile.role !== "admin") {
      navigate("/dashboard");
      return;
    }

    fetchStats();
  }, [profile, navigate]);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Hostels",
      value: stats.hostels,
      icon: Building,
      color: "blue",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      label: "Total Bookings",
      value: stats.bookings,
      icon: Calendar,
      color: "green",
      bgColor: "bg-green-50",
      iconColor: "text-green-500",
    },
    {
      label: "Average Rating",
      value: stats.avgRating.toFixed(1),
      icon: Star,
      color: "yellow",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 pt-12 pb-8 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-purple-100">System overview and management</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4">
        <div className="grid grid-cols-1 gap-4 mb-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-14 h-14 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-[#3D7BFF] to-[#3367E6] text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              <Building className="w-5 h-5" />
              Manage Hostels
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-gray-50 text-gray-700 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              <Users className="w-5 h-5" />
              View All Users
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-gray-50 text-gray-700 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              <Calendar className="w-5 h-5" />
              Manage Bookings
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">System Status</h3>
              <p className="text-sm text-green-600">All systems operational</p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Database</span>
              <span className="text-green-600 font-semibold">Healthy</span>
            </div>
            <div className="flex justify-between">
              <span>API</span>
              <span className="text-green-600 font-semibold">Online</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated</span>
              <span className="text-gray-500">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
