import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useHostel } from "@/react-app/hooks/useHostels";
import { ArrowLeft, CreditCard, Smartphone, Building2, Check } from "lucide-react";

export default function BookingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hostel, loading } = useHostel(id!);
  const [selectedPayment, setSelectedPayment] = useState<string>("mobile_money");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    // Set default check-in to today
    const today = new Date().toISOString().split("T")[0];
    setCheckInDate(today);
    
    // Set default check-out to 1 month from today
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setCheckOutDate(nextMonth.toISOString().split("T")[0]);
  }, []);

  const paymentMethods = [
    {
      id: "mobile_money",
      name: "Mobile Money",
      icon: Smartphone,
      description: "MTN, Airtel Money",
    },
    {
      id: "bank_transfer",
      name: "Bank Transfer",
      icon: Building2,
      description: "Direct bank deposit",
    },
    {
      id: "cash",
      name: "Cash",
      icon: CreditCard,
      description: "Pay on arrival",
    },
  ];

  const handleBooking = async () => {
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hostel_id: Number(id),
          check_in_date: checkInDate,
          check_out_date: checkOutDate,
          notes: `Payment Method: ${selectedPayment}${phoneNumber ? `, Phone: ${phoneNumber}` : ""}`,
        }),
      });

      if (response.ok) {
        setShowConfirmation(true);
        setTimeout(() => {
          navigate("/dashboard");
        }, 3000);
      }
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed. Please try again.");
    }
  };

  if (loading || !hostel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  const monthlyPrice = hostel.price_per_month;
  const serviceFee = monthlyPrice * 0.05; // 5% service fee
  const totalPrice = monthlyPrice + serviceFee;

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Booking Confirmed!
          </h2>
          <p className="text-gray-600 mb-6">
            Your booking request has been sent to the landlord. They will contact you shortly to confirm payment details.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-[#3D7BFF] text-white py-3 rounded-xl font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-white mb-2">Complete Booking</h1>
          <p className="text-blue-100">{hostel.name}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Booking Details</h2>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Check-in Date</label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Check-out Date</label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mb-4">
            <h3 className="font-bold text-gray-900 mb-3">Price Breakdown</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Monthly rent</span>
                <span>UGX {monthlyPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Service fee (5%)</span>
                <span>UGX {serviceFee.toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#3D7BFF]">UGX {totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Payment Method</h2>
          
          <div className="space-y-3 mb-6">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              const isSelected = selectedPayment === method.id;
              
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? "border-[#3D7BFF] bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isSelected ? "bg-[#3D7BFF]" : "bg-gray-100"
                  }`}>
                    <Icon className={`w-6 h-6 ${isSelected ? "text-white" : "text-gray-600"}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900">{method.name}</div>
                    <div className="text-sm text-gray-500">{method.description}</div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-[#3D7BFF] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {selectedPayment === "mobile_money" && (
            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Mobile Money Number
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0700000000"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
              />
              <p className="text-xs text-gray-500 mt-2">
                You'll receive a payment prompt on your phone
              </p>
            </div>
          )}
        </div>

        <button
          onClick={handleBooking}
          className="w-full bg-[#3D7BFF] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-all"
        >
          Confirm Booking
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          The landlord will contact you to confirm payment details
        </p>
      </div>
    </div>
  );
}
