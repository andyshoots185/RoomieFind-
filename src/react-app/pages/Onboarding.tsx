import { useAuth } from "@getmocha/users-service/react";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { GraduationCap } from "lucide-react";

export default function Onboarding() {
  const { user, redirectToLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-[#3D7BFF] w-24 h-24 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-lg shadow-blue-200">
          <GraduationCap className="w-14 h-14 text-white" strokeWidth={2.5} />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          RoomieFind
        </h1>
        
        <p className="text-lg text-gray-600 mb-12">
          Find rooms & roommates for university students
        </p>

        <div className="space-y-4">
          <button
            onClick={redirectToLogin}
            className="w-full bg-[#3D7BFF] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-all duration-200 hover:shadow-xl hover:scale-[1.02]"
          >
            Get Started
          </button>
          
          <button
            onClick={redirectToLogin}
            className="w-full bg-white text-gray-700 py-4 rounded-2xl font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-md"
          >
            Login
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[#3D7BFF]">500+</div>
              <div className="text-sm text-gray-600">Hostels</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#3D7BFF]">2K+</div>
              <div className="text-sm text-gray-600">Students</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#3D7BFF]">98%</div>
              <div className="text-sm text-gray-600">Satisfied</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
