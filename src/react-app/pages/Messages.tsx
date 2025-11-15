import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import { Message, UserProfile } from "@/shared/types";
import BottomNav from "@/react-app/components/BottomNav";
import { ArrowLeft, Send, User } from "lucide-react";

export default function Messages() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [conversations, setConversations] = useState<any[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [otherUserProfile, setOtherUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (userId) {
      fetchMessages(userId);
      fetchUserProfile(userId);
      // Poll for new messages every 3 seconds
      const interval = setInterval(() => fetchMessages(userId), 3000);
      return () => clearInterval(interval);
    } else {
      fetchConversations();
    }
  }, [userId]);

  const fetchConversations = async () => {
    try {
      const response = await fetch("/api/conversations");
      if (response.ok) {
        const data = await response.json();
        // Fetch profile for each conversation
        const conversationsWithProfiles = await Promise.all(
          data.map(async (conv: any) => {
            try {
              const profileRes = await fetch(`/api/profile?user_id=${conv.other_user_id}`);
              if (profileRes.ok) {
                const profile = await profileRes.json();
                return { ...conv, profile };
              }
            } catch (err) {
              console.error("Failed to fetch profile:", err);
            }
            return conv;
          })
        );
        setConversations(conversationsWithProfiles);
      }
    } catch (error) {
      console.error("Failed to fetch conversations:", error);
    }
  };

  const fetchMessages = async (otherUserId: string) => {
    try {
      const response = await fetch(`/api/messages/${otherUserId}`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  const fetchUserProfile = async (otherUserId: string) => {
    try {
      const response = await fetch(`/api/profile?user_id=${otherUserId}`);
      if (response.ok) {
        const data = await response.json();
        setOtherUserProfile(data);
      }
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !userId) return;

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiver_id: userId,
          message: newMessage,
        }),
      });

      if (response.ok) {
        setNewMessage("");
        fetchMessages(userId);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  if (userId) {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/messages")}
              className="w-10 h-10 flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">
                {otherUserProfile?.name || "User"}
              </div>
              <div className="text-xs text-gray-500">
                {otherUserProfile?.role === "landlord" ? "Landlord" : otherUserProfile?.campus || "Student"}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 pb-24">
          {messages.map((message, index) => {
            const isSent = message.sender_id === user?.id;
            const prevMessage = index > 0 ? messages[index - 1] : null;
            const showAvatar = !prevMessage || prevMessage.sender_id !== message.sender_id;
            
            return (
              <div
                key={message.id}
                className={`flex gap-2 ${isSent ? "justify-end" : "justify-start"}`}
              >
                {!isSent && (
                  <div className="flex-shrink-0 w-8 h-8">
                    {showAvatar && (
                      <div className="w-8 h-8 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-full flex items-center justify-center">
                        {otherUserProfile?.avatar_url ? (
                          <img
                            src={otherUserProfile.avatar_url}
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <User className="w-5 h-5 text-white" />
                        )}
                      </div>
                    )}
                  </div>
                )}
                
                <div className={`flex flex-col ${isSent ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2 ${
                      isSent
                        ? "bg-[#3D7BFF] text-white rounded-2xl rounded-br-md"
                        : "bg-white text-gray-900 rounded-2xl rounded-bl-md shadow-sm border border-gray-100"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.message}</p>
                  </div>
                  <div
                    className={`text-xs mt-0.5 px-2 ${
                      isSent ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {new Date(message.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                
                {isSent && <div className="flex-shrink-0 w-8" />}
              </div>
            );
          })}
        </div>

        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-[#3D7BFF]/20"
            />
            <button
              onClick={handleSendMessage}
              className="w-12 h-12 bg-[#3D7BFF] rounded-full flex items-center justify-center shadow-lg shadow-blue-200 hover:bg-[#3367E6] transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Messages</h1>

        {conversations.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            {conversations.map((conv, index) => (
              <div
                key={index}
                onClick={() => navigate(`/messages/${conv.other_user_id}`)}
                className="flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#3D7BFF] to-[#3367E6] rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-900">
                    {conv.profile?.name || "User"}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {conv.profile?.role === "landlord" ? "Landlord" : "Student"}
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(conv.last_message_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Send className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              No Messages Yet
            </h3>
            <p className="text-gray-600">
              Start matching with roommates or contact landlords to begin chatting!
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
